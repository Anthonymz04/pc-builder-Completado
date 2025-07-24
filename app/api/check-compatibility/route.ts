// app/api/check-compatibility/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { serverSupabase } from '@/utils/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const components = await request.json()
    const supabase = serverSupabase

    const issues: string[] = []
    const warnings: string[] = []
    const recommendations: string[] = []
    const aiSuggestions: Record<string, string> = {}
    let aiCandidates: { id: number; name: string }[] = []

    // 0. Leer nombre y socket del CPU y nombre de la motherboard actual
    let cpuName: string | null = null
    let cpuSocket: string | null = null
    let mbName: string | null = null

    if (components.cpu) {
      const { data: cpuRec } = await supabase
        .from('cpus')
        .select('name,socket')
        .eq('id', Number(components.cpu))
        .single()
      cpuName = cpuRec?.name ?? null
      cpuSocket = cpuRec?.socket ?? null
    }
    if (components.motherboard) {
      const { data: mbRec } = await supabase
        .from('motherboards')
        .select('name')
        .eq('id', Number(components.motherboard))
        .single()
      mbName = mbRec?.name ?? null
    }

    // 1. Verificar con función RPC
    if (components.cpu && components.motherboard) {
      const { data: rpcData, error: rpcErr } = await supabase
        .rpc('check_build_compatibility', {
          p_cpu_id: Number(components.cpu),
          p_motherboard_id: Number(components.motherboard),
          p_ram_id: components.ram ? Number(components.ram) : null,
          p_gpu_id: components.gpu ? Number(components.gpu) : null,
          p_case_id: components.case ? Number(components.case) : null,
          p_psu_id: components.psu ? Number(components.psu) : null,
        })
        .single()

      if (rpcErr) {
        console.error('RPC error:', rpcErr)
      } else if (rpcData) {
        const compat = rpcData as {
          isCompatible: boolean
          issues: string[]
          warnings: string[]
        }
        // Traducir issue de socket a un texto legible
        compat.issues.forEach((issue) => {
          if (
            cpuName &&
            mbName &&
            cpuSocket &&
            issue.includes('CPU socket')
          ) {
            issues.push(
              `El procesador ${cpuName} (socket ${cpuSocket}) no encaja en la motherboard ${mbName}.`
            )
          } else {
            issues.push(issue)
          }
        })
        compat.warnings.forEach((w) => warnings.push(w))
      }
    }

    // 2. Recomendaciones genéricas
    if (components.cpu && components.gpu) {
      recommendations.push(
        'Considera balancear CPU y GPU para evitar cuellos de botella'
      )
    }
    if (!components.storage || !components.storage.includes('SSD')) {
      recommendations.push(
        'Incluye un SSD para mejorar tiempos de arranque y carga de aplicaciones'
      )
    }

    // 3. Sugerencia IA sólo si detectamos incompatibilidad de socket
    const cpuMbIssue = issues.find((i) =>
      i.startsWith('El procesador')
    )
    if (
      cpuMbIssue &&
      process.env.DEEPSEEK_API_KEY &&
      process.env.DEEPSEEK_MODEL &&
      cpuSocket
    ) {
      // 3.1 obtener las motherboards compatibles de la DB
      const { data: mbs } = await supabase
        .from('motherboards')
        .select('id,name')
        .eq('socket', cpuSocket)
        .limit(10)

      aiCandidates = mbs || []
      const options = aiCandidates.map((m) => m.name).join(', ')

      // 3.2 llamar a DeepSeek
      const res = await fetch(
        'https://api.deepseek.com/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
          },
          body: JSON.stringify({
            model: process.env.DEEPSEEK_MODEL,
            messages: [
              {
                role: 'system',
                content:
                  'Eres un asistente experto en hardware de PC. Responde en un solo párrafo claro y conciso, sin negritas ni viñetas, explica el problema y sugiere una de estas motherboards.',
              },
              {
                role: 'user',
                content: `Detecté que el CPU ${cpuName} usa socket ${cpuSocket} y no encaja. Opciones disponibles: ${options}. ¿Cuál eliges y por qué?`,
              },
            ],
          }),
        }
      )

      if (res.ok) {
        const js = await res.json()
        const suggestion = js.choices?.[0]?.message?.content?.trim()
        if (suggestion) {
          aiSuggestions.motherboard = suggestion
        }
      } else {
        console.error('DeepSeek error:', await res.text())
      }
    }

    // 4. Devolver todo junto
    return NextResponse.json({
      isCompatible: issues.length === 0,
      issues,
      warnings,
      recommendations,
      aiSuggestions,
      aiCandidates, // lista de motherboards del DB
    })
  } catch (e: any) {
    console.error('Error checking compatibility:', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
