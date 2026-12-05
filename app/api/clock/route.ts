import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const sql = neon(process.env.DATABASE_URL!);

export async function GET() {
    const rows = await sql`SELECT offset_seconds FROM clock_state WHERE id = 1`;
    const offsetSeconds = rows[0]?.offset_seconds ?? 0;

    return NextResponse.json(
        { offsetSeconds },
        { headers: { "Cache-Control": "no-store" } }
    );
}

export async function POST(req: Request) {
    const { deltaSeconds, reset } = await req.json();

    if (reset) {
        await sql`UPDATE clock_state SET offset_seconds = 0 WHERE id = 1`;
    } else {
        await sql`
      UPDATE clock_state
      SET offset_seconds = offset_seconds + ${deltaSeconds}
      WHERE id = 1
    `;
    }

    return NextResponse.json({ ok: true });
}