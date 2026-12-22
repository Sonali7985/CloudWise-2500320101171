import { NextResponse } from "next/server";
import { calculateEstimate } from "@/lib/calculator";

export async function POST(request) {
  try {
    const body = await request.json();
    const result = calculateEstimate(body);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid input", details: err.message },
      { status: 400 }
    );
  }
}
