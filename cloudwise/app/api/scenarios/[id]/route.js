import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const { rows } = await pool.query(
      `SELECT id, name, input_json, result_json, created_at
       FROM scenarios
       WHERE id = $1`,
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Scenario not found" }, { status: 404 });
    }

    return NextResponse.json({ scenario: rows[0] });
  } catch (err) {
    return NextResponse.json(
      { error: "Database error", details: err.message },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    await pool.query(`DELETE FROM scenarios WHERE id = $1`, [id]);
    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete scenario", details: err.message },
      { status: 500 }
    );
  }
}
