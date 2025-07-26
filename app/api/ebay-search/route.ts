import { NextRequest, NextResponse } from "next/server"
import { getEbayAccessToken } from "@/lib/ebayAuth"

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json()
    if (!query || !query.trim()) {
      return NextResponse.json({ results: [], error: "Missing query" }, { status: 400 })
    }

    const env = process.env.EBAY_ENV || "production"
    const baseUrl =
      env === "sandbox"
        ? "https://api.sandbox.ebay.com/buy/browse/v1/item_summary/search"
        : "https://api.ebay.com/buy/browse/v1/item_summary/search"

    const token = await getEbayAccessToken()

    // Incluimos fieldgroups=EXTENDED para obtener ciudad, estado y país
    const url = `${baseUrl}?q=${encodeURIComponent(query)}&limit=10&fieldgroups=EXTENDED`

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "X-EBAY-C-MARKETPLACE-ID": "EBAY_US",  // marketplace explícito
        "Accept-Language": "en-US",            // idioma para resultados consistentes
      },
    })

    const raw = await res.text()
    if (!res.ok) {
      console.error("Browse API error:", res.status, raw)
      throw new Error("Browse API HTTP " + res.status)
    }

    const data = JSON.parse(raw)
    const items = data.itemSummaries || []

    const results = items.map((it: any) => {
      // Combina city, stateOrProvince y country si existen
      const loc = it.itemLocation || {}
      const locationParts = [
        loc.city,
        loc.stateOrProvince,
        loc.country
      ].filter(Boolean)
      const location = locationParts.length
        ? locationParts.join(", ")
        : "Unknown"

      return {
        title: it.title,
        price: it.price ? `$${it.price.value}` : "N/A",
        condition: it.condition || "Unknown",
        shipping: it.shippingOptions?.[0]?.shippingCost
          ? `$${it.shippingOptions[0].shippingCost.value} shipping`
          : "Free shipping",
        location,
        url: it.itemWebUrl,
        imageUrl: it.image?.imageUrl,
        seller: {
          name: it.seller?.username || "Unknown",
          rating: it.seller?.feedbackPercentage
            ? parseFloat(it.seller.feedbackPercentage)
            : 0,
          feedbackCount: it.seller?.feedbackScore
            ? parseInt(it.seller.feedbackScore)
            : 0,
        },
      }
    })

    return NextResponse.json({ results, source: "browse" })
  } catch (e: any) {
    console.error("eBay browse search error:", e)
    return NextResponse.json(
      { error: e.message, results: [] },
      { status: 500 }
    )
  }
}
