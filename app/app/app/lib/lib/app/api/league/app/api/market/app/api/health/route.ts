
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "online",
    application: "EXILE FLIPPER",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
}
