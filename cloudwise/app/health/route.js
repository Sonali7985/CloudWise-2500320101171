import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    roll_no: process.env.ROLL_NO || "2300320100000",
    problem: 2,
    commit: (process.env.VERCEL_GIT_COMMIT_SHA || "local").slice(0, 7),
  });
}
// health check route for the app, returns roll number, problem number, and commit hash