// lib/ebayAuth.ts
const EBAY_SCOPE = "https://api.ebay.com/oauth/api_scope"

let cachedToken: { value: string; expiresAt: number } | null = null

export async function getEbayAccessToken() {
  if (cachedToken && Date.now() < cachedToken.expiresAt - 60_000) {
    return cachedToken.value
  }

  const env = process.env.EBAY_ENV || "production"
  const clientId = process.env.EBAY_CLIENT_ID
  const clientSecret = process.env.EBAY_CLIENT_SECRET
  if (!clientId || !clientSecret) throw new Error("Missing eBay client credentials")

  const tokenUrl =
    env === "sandbox"
      ? "https://api.sandbox.ebay.com/identity/v1/oauth2/token"
      : "https://api.ebay.com/identity/v1/oauth2/token"

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64")

  const body = new URLSearchParams({
    grant_type: "client_credentials",
    scope: EBAY_SCOPE,
  })

  const res = await fetch(tokenUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${basic}`,
    },
    body: body.toString(),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error("eBay token error: " + text)
  }

  const json = await res.json()
  cachedToken = {
    value: json.access_token,
    expiresAt: Date.now() + json.expires_in * 1000,
  }
  return json.access_token
}
