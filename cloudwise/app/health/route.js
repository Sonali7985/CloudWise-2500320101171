import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    roll_no: process.env.ROLL_NO || "2500320101171",
    problem: 2,
    commit: process.env.VERCEL_GIT_COMMIT_SHA || "local",
  });
}
