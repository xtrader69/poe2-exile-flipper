
import { NextResponse } from "next/server";
import { getActiveLeagues } from "@/lib/ggg";

export const revalidate = 3600;

export async function GET() {
  try {
    const leagues = await getActiveLeagues();

    const poe2Leagues = leagues.filter((league) =>
      league.id.toLowerCase().includes("poe2")
    );

    return NextResponse.json({
      success: true,
      leagues: poe2Leagues,
      source: "GGG Official API",
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("League API error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to retrieve league information",
      },
      { status: 502 }
    );
  }
}
