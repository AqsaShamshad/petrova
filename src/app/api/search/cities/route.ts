import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const text = searchParams.get("text");

  // Ignore short or empty queries
  if (!text || text.length < 2) {
    return NextResponse.json([]);
  }

  const url = `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?countryIds=PK&namePrefix=${encodeURIComponent(
    text
  )}&limit=8&sort=-population`;

  try {
    const res = await fetch(url, {
      headers: {
        "X-RapidAPI-Key": process.env.RAPIDAPI_KEY!,
        "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
      },
    });

    if (!res.ok) throw new Error("Failed to fetch from GeoDB");

    const data = await res.json();

    const cities = data.data.map((c: any) => ({
      city: c.city,
      region: c.region,
      country: c.country,
    }));

    return NextResponse.json(cities);
  } catch (err) {
    console.error("City search error:", err);
    return NextResponse.json([], { status: 500 });
  }
}
