import { SYSTEM_CONFIG } from "./config";

export function recommendModels(input) {
  const { users, needsOsControl, dataOnCampus } = input;

  let deploymentModel = "Public";
  const reasons = [];

  if (dataOnCampus && needsOsControl) {
    deploymentModel = "Private";
    reasons.push("Campus data residency and OS-level control require Private deployment.");
  } else if (dataOnCampus) {
    deploymentModel = "Hybrid";
    reasons.push("Data stays on campus while bursty workloads use Hybrid cloud.");
  } else {
    reasons.push("No campus restriction, so Public cloud gives the lowest entry cost.");
  }

  let serviceModel = "PaaS";
  if (needsOsControl) {
    serviceModel = "IaaS";
    reasons.push("OS-level control selected, so IaaS fits best.");
  } else if (users <= 50) {
    serviceModel = "SaaS";
    reasons.push("Small user count makes per-user SaaS competitive.");
  } else {
    reasons.push("Managed scaling without OS maintenance favors PaaS.");
  }

  return { serviceModel, deploymentModel, reasons };
}

export function simulateElasticity(rpsCurve, capacityRps, pricePerHour) {
  const { targetUtilisation, minInstances, scaleUpDelayHours, hoursInMonth } = SYSTEM_CONFIG;
  const effectiveCap = capacityRps * targetUtilisation;

  const neededSeries = rpsCurve.map((rps) =>
    Math.max(minInstances, Math.ceil(rps / effectiveCap))
  );

  const peakNeeded = Math.max(...neededSeries);
  const runningSeries = [];
  const slaBreachHours = [];

  for (let h = 0; h < 24; h++) {
    const prevRunning = h === 0 ? neededSeries[0] : runningSeries[h - 1];
    const delayedTarget =
      h - scaleUpDelayHours >= 0 ? neededSeries[h - scaleUpDelayHours] : neededSeries[0];

    const running =
      neededSeries[h] > prevRunning
        ? Math.max(minInstances, Math.min(neededSeries[h], delayedTarget))
        : neededSeries[h];

    runningSeries.push(running);
    if (neededSeries[h] > running) {
      slaBreachHours.push(h);
    }
  }

  const actualSum = runningSeries.reduce((a, b) => a + b, 0);
  const fixedPeakSum = peakNeeded * 24;
  const overProvisionWastePct = Number(
    (((fixedPeakSum - actualSum) / fixedPeakSum) * 100).toFixed(1)
  );

  const monthlyCompute = actualSum * 30 * pricePerHour;
  const fixedPeakMonthlyCompute = fixedPeakSum * 30 * pricePerHour;
  const moneySavedByScaling = Math.max(0, fixedPeakMonthlyCompute - monthlyCompute);

  const hourly = rpsCurve.map((rps, hour) => ({
    hour,
    rps,
    needed: neededSeries[hour],
    running: runningSeries[hour],
    fixedPeak: peakNeeded,
    breach: neededSeries[hour] > runningSeries[hour],
  }));

  return {
    peakNeeded,
    actualSum,
    monthlyCompute,
    moneySavedByScaling,
    overProvisionWastePct,
    slaBreachHours,
    hoursInMonth,
    hourly,
  };
}

export function calculateEstimate(rawInput) {
  const input = {
    name: rawInput.name || "Untitled Scenario",
    users: Number(rawInput.users || 100),
    storageGb: Number(rawInput.storageGb || 100),
    dataOutGb: Number(rawInput.dataOutGb || 200),
    needsOsControl: Boolean(rawInput.needsOsControl),
    dataOnCampus: Boolean(rawInput.dataOnCampus),
    vmSize: rawInput.vmSize || "medium",
    rpsCurve:
      Array.isArray(rawInput.rpsCurve) && rawInput.rpsCurve.length === 24
        ? rawInput.rpsCurve.map(Number)
        : Array.from({ length: 24 }, (_, h) => (h >= 9 && h <= 17 ? 180 : 40)),
  };

  const userScaleFactor = Math.max(0.25, input.users / 500);
  const effectiveRpsCurve = input.rpsCurve.map((rps) =>
    Math.max(10, Math.round(rps * userScaleFactor))
  );

  const storageCost = input.storageGb * SYSTEM_CONFIG.storagePerGbMonth;
  const transferCost = input.dataOutGb * SYSTEM_CONFIG.dataTransferOutPerGb;
  const vm = SYSTEM_CONFIG.iaas[input.vmSize] || SYSTEM_CONFIG.iaas.medium;

  const elasticity = simulateElasticity(effectiveRpsCurve, vm.capacityRps, vm.pricePerHour);
  const paasSim = simulateElasticity(
    effectiveRpsCurve,
    SYSTEM_CONFIG.paas.capacityRps,
    SYSTEM_CONFIG.paas.pricePerHour
  );

  const reservedCompute =
    elasticity.peakNeeded *
    vm.pricePerHour *
    SYSTEM_CONFIG.hoursInMonth *
    (1 - SYSTEM_CONFIG.iaas.reservedDiscount);

  const saasCompute = input.users * SYSTEM_CONFIG.saas.pricePerUserMonth;
  const onPremCompute =
    SYSTEM_CONFIG.onPremise.oneTimeCost / SYSTEM_CONFIG.onPremise.amortiseMonths +
    SYSTEM_CONFIG.onPremise.monthlyPowerUpkeep;

  const breakdown = {
    onDemandIaas: {
      compute: elasticity.monthlyCompute,
      storage: storageCost,
      transfer: transferCost,
      total: elasticity.monthlyCompute + storageCost + transferCost,
    },
    reservedIaas: {
      compute: reservedCompute,
      storage: storageCost,
      transfer: transferCost,
      total: reservedCompute + storageCost + transferCost,
    },
    paas: {
      compute: paasSim.monthlyCompute,
      storage: storageCost,
      transfer: transferCost,
      total: paasSim.monthlyCompute + storageCost + transferCost,
    },
    saas: {
      compute: saasCompute,
      storage: 0,
      transfer: 0,
      total: saasCompute,
    },
    onPremise: {
      compute: onPremCompute,
      storage: storageCost,
      transfer: 0,
      total: onPremCompute + storageCost,
    },
  };

  const recommendation = recommendModels(input);

  const breakEven = Array.from({ length: 48 }, (_, idx) => {
    const month = idx + 1;
    const onPremCumulative =
      SYSTEM_CONFIG.onPremise.oneTimeCost +
      month * (SYSTEM_CONFIG.onPremise.monthlyPowerUpkeep + storageCost);
    const cloudCumulative = month * breakdown.onDemandIaas.total;
    return { month, onPremCumulative, cloudCumulative };
  });

  const breakEvenMonth =
    breakEven.find((row) => row.onPremCumulative <= row.cloudCumulative)?.month || null;

  return {
    input,
    recommendation,
    breakdown,
    elasticity,
    breakEvenMonth,
    breakEven,
  };
}
