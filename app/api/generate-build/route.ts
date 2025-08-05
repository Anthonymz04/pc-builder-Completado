// app/api/generate-build/route.ts
import { NextRequest, NextResponse } from "next/server"

export const runtime = "nodejs" // asegura que corra en Node, no en edge

// Util simple para extraer el primer bloque JSON válido
function extractJsonBlock(text: string) {
  const start = text.indexOf("{")
  const end = text.lastIndexOf("}")
  if (start === -1 || end === -1 || end <= start) return null
  return text.slice(start, end + 1)
}

export async function POST(request: NextRequest) {
  try {
    const { budget, usage, preferences } = await request.json()

    if (budget == null || !usage) {
      return NextResponse.json(
        { error: "Faltan parámetros: budget y usage son obligatorios" },
        { status: 400 }
      )
    }

    const apiKey = process.env.DEEPSEEK_API_KEY
    const model = process.env.DEEPSEEK_MODEL || "deepseek-chat"
    if (!apiKey) {
      return NextResponse.json(
        { error: "DEEPSEEK_API_KEY no configurada" },
        { status: 500 }
      )
    }

    const userPrompt = `
Eres un experto en hardware de PC gaming. Genera una build completa basada en:
- Presupuesto: $${budget} USD
- Uso principal: ${usage}
- Preferencias: ${preferences || "Ninguna"}

Responde SOLO con un JSON válido con esta estructura EXACTA (sin comentarios, sin texto fuera de las llaves):
{
  "totalPrice": número,s
  "components": [
    { "type": "CPU",        "name": "nombre del componente", "price": precio_en_numero, "reason": "explicación breve" },
    { "type": "GPU",        "name": "nombre del componente", "price": precio_en_numero, "reason": "explicación breve" },
    { "type": "Motherboard","name": "nombre del componente", "price": precio_en_numero, "reason": "explicación breve" },
    { "type": "RAM",        "name": "nombre del componente", "price": precio_en_numero, "reason": "explicación breve" },
    { "type": "Storage",    "name": "nombre del componente", "price": precio_en_numero, "reason": "explicación breve" },
    { "type": "PSU",        "name": "nombre del componente", "price": precio_en_numero, "reason": "explicación breve" },
    { "type": "Case",       "name": "nombre del componente", "price": precio_en_numero, "reason": "explicación breve" }
  ],
  "explanation": "explicación general de la build en 2 oraciones",
  "performanceNotes": "notas sobre el rendimiento esperado en 2 oraciones (dame tambien el porcentaje de cuello de botella)"
}

REGLAS:
- Necesito que solo trabajes con informacion de computadoras, si te preguntan algo que no tiene nada que ver en el tema, no muestres nada en componentes y en la explicacion dile que solo trabajas para armar una computadora
- EXACTAMENTE 7 objetos en "components" y en ese orden.
- siempre trata de llegar al presupuesto estimado que se te ha pedido.
- Empieza con "{" y termina con "}" (ningún texto antes o después).
- Dentro de la explicacion breve de los componentes, necesito que resaltes que el presupuesto 
es muy poco para lo que se pide si es necesario, osea usa el sentido comun si las preferencias o presupuesto es muy absurdo para lo que te piden
`

    // Llamada a DeepSeek (API compatible con OpenAI)
    const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        messages: [
          { role: "system", content: "Eres un asistente útil y preciso." },
          { role: "user", content: userPrompt },
        ],
      }),
    })

    const raw = await res.text()
    if (!res.ok) {
      console.error("DeepSeek error:", res.status, raw)
      return NextResponse.json(
        { error: `DeepSeek HTTP ${res.status}` },
        { status: res.status }
      )
    }

    const json = JSON.parse(raw)
    const content: string | undefined = json.choices?.[0]?.message?.content
    if (!content) {
      console.error("DeepSeek vacío:", json)
      throw new Error("Respuesta vacía de DeepSeek")
    }

    // Extraer el bloque JSON
    const jsonText = extractJsonBlock(content)
    if (!jsonText) {
      console.error("JSON inválido:\n", content)
      throw new Error("DeepSeek devolvió texto sin JSON válido")
    }

    let buildData: any
    try {
      buildData = JSON.parse(jsonText)
    } catch (err) {
      console.error("Error parseando JSON:", err, jsonText)
      throw new Error("JSON malformado de DeepSeek")
    }

    // Post-proceso: añadir enlaces eBay
    buildData.components = buildData.components.map((c: any) => ({
      ...c,
      amazonLink: `https://www.amazon.com/s?k=${encodeURIComponent(c.name)}`,
    }))

    return NextResponse.json(buildData)
  } catch (err: any) {
    console.error("Error generando build:", err)
    return NextResponse.json(
      { error: err.message || "Error interno al generar la build" },
      { status: 500 }
    )
  }
}
