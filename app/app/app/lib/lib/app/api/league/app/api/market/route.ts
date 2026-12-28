
import { NextRequest, NextResponse } from "next/server";
import { getExchangeHistory } from "@/lib/ggg";

export const revalidate = 300;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const league = searchParams.get("league");
  const have = searchParams.get("have");
  const want = searchParams.get("want");

  if (!league || !have || !want) {
    return NextResponse.json(
      { error: "Missing league, have or want parameter" },
      { status: 400 }
    );
  }

  try {
    const history = await getExchangeHistory(
      league,
      have,
      want
    );

    return NextResponse.json({
      success: true,
      dataType: "historical",
      source: "GGG Official API",
      updatedAt: new Date().toISOString(),
      history,
    });
  } catch (error) {
    console.error("Market API error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve historical market data" },
      { status: 502 }
    );
  }
}
