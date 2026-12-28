
const GGG_API = "https://www.pathofexile.com";

export interface League {
  id: string;
  realm?: string;
}

export interface ExchangeHistory {
  id: string;
  data: unknown[];
}

export async function getActiveLeagues(): Promise<League[]> {
  const response = await fetch(
    `${GGG_API}/api/leagues?type=main&compact=1`,
    {
      headers: {
        Accept: "application/json",
        "User-Agent": "EXILE-FLIPPER/1.0 contact=developer",
      },
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    throw new Error(`GGG league request failed: ${response.status}`);
  }

  return response.json();
}

export async function getExchangeHistory(
  league: string,
  have: string,
  want: string
): Promise<ExchangeHistory> {
  const params = new URLSearchParams({
    have,
    want,
  });

  const response = await fetch(
    `${GGG_API}/api/economy/history/${encodeURIComponent(
      league
    )}/exchange?${params}`,
    {
      headers: {
        Accept: "application/json",
        "User-Agent": "EXILE-FLIPPER/1.0 contact=developer",
      },
      next: { revalidate: 300 },
    }
  );

  if (!response.ok) {
    throw new Error(`GGG history request failed: ${response.status}`);
  }

  return response.json();
}
