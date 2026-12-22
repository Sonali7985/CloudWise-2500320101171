import { NextResponse } from "next/server";
import crypto from "crypto";
import { pool } from "@/lib/db";
import { calculateEstimate } from "@/lib/calculator";

export async function GET() {
  try {
    const { rows } = await pool.query(
      `SELECT id, name, input_json, result_json, created_at
       FROM scenarios
       ORDER BY created_at DESC`
    );
    return NextResponse.json({ scenarios: rows });
  } catch (err) {
    return NextResponse.json(
      { error: "Database error", details: err.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = (body.name || "Untitled Scenario").trim();
    const result = calculateEstimate(body);
    const id = crypto.randomUUID().slice(0, 8);

    const { rows } = await pool.query(
      `INSERT INTO scenarios (id, name, input_json, result_json)
       VALUES ($1, $2, $3::jsonb, $4::jsonb)
       RETURNING id, name, input_json, result_json, created_at`,
      [id, name, JSON.stringify(result.input), JSON.stringify(result)]
    );

    return NextResponse.json({ scenario: rows[0] }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to save scenario", details: err.message },
      { status: 500 }
    );
  }
}
