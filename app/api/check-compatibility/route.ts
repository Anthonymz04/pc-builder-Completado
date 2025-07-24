import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/utils/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const components = await request.json()
    const supabase = createClient()

    // Mock compatibility check logic
    // In production, this would query your Supabase database
    const issues: string[] = []
    const warnings: string[] = []
    const recommendations: string[] = []

    // Check CPU and Motherboard socket compatibility
    if (components.cpu && components.motherboard) {
      const cpuSocket = getCpuSocket(components.cpu)
      const motherboardSocket = getMotherboardSocket(components.motherboard)

      if (cpuSocket !== motherboardSocket) {
        issues.push(`El CPU (${cpuSocket}) no es compatible con la motherboard (${motherboardSocket})`)
      }
    }

    // Check RAM compatibility
    if (components.ram && components.motherboard) {
      const ramType = getRamType(components.ram)
      const motherboardRamType = getMotherboardRamType(components.motherboard)

      if (ramType !== motherboardRamType) {
        issues.push(`La RAM ${ramType} no es compatible con la motherboard que soporta ${motherboardRamType}`)
      }
    }

    // Check PSU wattage
    if (components.psu && components.gpu) {
      const psuWattage = getPsuWattage(components.psu)
      const estimatedConsumption = calculatePowerConsumption(components)

      if (psuWattage < estimatedConsumption * 1.2) {
        warnings.push(
          `La fuente de ${psuWattage}W podría ser insuficiente. Se recomienda al menos ${Math.ceil(estimatedConsumption * 1.2)}W`,
        )
      }
    }

    // Check GPU clearance
    if (components.gpu && components.case) {
      const gpuLength = getGpuLength(components.gpu)
      const caseGpuClearance = getCaseGpuClearance(components.case)

      if (gpuLength > caseGpuClearance) {
        issues.push(`La GPU (${gpuLength}mm) no cabe en el gabinete (máximo ${caseGpuClearance}mm)`)
      }
    }

    // Add general recommendations
    if (components.cpu && components.gpu) {
      const bottleneck = calculateBottleneck(components.cpu, components.gpu)
      if (bottleneck > 15) {
        recommendations.push(`Considera balancear mejor CPU y GPU para evitar cuello de botella del ${bottleneck}%`)
      }
    }

    if (!components.storage || !components.storage.includes("SSD")) {
      recommendations.push("Se recomienda incluir un SSD para mejor rendimiento del sistema")
    }

    const result = {
      isCompatible: issues.length === 0,
      issues,
      warnings,
      recommendations,
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error("Error checking compatibility:", error)
    return NextResponse.json({ error: "Error al verificar compatibilidad" }, { status: 500 })
  }
}

// Helper functions for compatibility checking
function getCpuSocket(cpu: string): string {
  if (cpu.includes("Intel")) {
    if (cpu.includes("12") || cpu.includes("13")) return "LGA1700"
    if (cpu.includes("10") || cpu.includes("11")) return "LGA1200"
  }
  if (cpu.includes("AMD")) {
    if (cpu.includes("7000")) return "AM5"
    if (cpu.includes("5000") || cpu.includes("3000")) return "AM4"
  }
  return "Unknown"
}

function getMotherboardSocket(motherboard: string): string {
  if (motherboard.includes("B550") || motherboard.includes("X570") || motherboard.includes("A520")) return "AM4"
  if (motherboard.includes("B650") || motherboard.includes("X670")) return "AM5"
  if (motherboard.includes("B660") || motherboard.includes("Z690") || motherboard.includes("H610")) return "LGA1700"
  if (motherboard.includes("B460") || motherboard.includes("Z490")) return "LGA1200"
  return "Unknown"
}

function getRamType(ram: string): string {
  if (ram.includes("DDR5")) return "DDR5"
  if (ram.includes("DDR4")) return "DDR4"
  return "Unknown"
}

function getMotherboardRamType(motherboard: string): string {
  if (motherboard.includes("B650") || motherboard.includes("X670") || motherboard.includes("Z690")) return "DDR5"
  return "DDR4"
}

function getPsuWattage(psu: string): number {
  const match = psu.match(/(\d+)W/)
  return match ? Number.parseInt(match[1]) : 500
}

function calculatePowerConsumption(components: any): number {
  let total = 100 // Base system consumption

  // CPU consumption estimates
  if (components.cpu) {
    if (components.cpu.includes("i9") || components.cpu.includes("7900X")) total += 125
    else if (components.cpu.includes("i7") || components.cpu.includes("7700X")) total += 100
    else if (components.cpu.includes("i5") || components.cpu.includes("5600X")) total += 75
  }

  // GPU consumption estimates
  if (components.gpu) {
    if (components.gpu.includes("4090")) total += 450
    else if (components.gpu.includes("4080")) total += 320
    else if (components.gpu.includes("4070")) total += 200
    else if (components.gpu.includes("3080")) total += 320
    else if (components.gpu.includes("3070")) total += 220
    else if (components.gpu.includes("3060")) total += 170
  }

  return total
}

function getGpuLength(gpu: string): number {
  // Mock GPU lengths in mm
  if (gpu.includes("4090")) return 336
  if (gpu.includes("4080")) return 310
  if (gpu.includes("4070")) return 285
  if (gpu.includes("3080")) return 320
  if (gpu.includes("3070")) return 285
  if (gpu.includes("3060")) return 242
  return 250 // Default
}

function getCaseGpuClearance(caseModel: string): number {
  // Mock case GPU clearances in mm
  if (caseModel.includes("H510")) return 381
  if (caseModel.includes("4000D")) return 360
  if (caseModel.includes("Meshify C")) return 315
  if (caseModel.includes("O11 Dynamic")) return 420
  return 320 // Default
}

function calculateBottleneck(cpu: string, gpu: string): number {
  // Simplified bottleneck calculation
  const cpuScore = getCpuScore(cpu)
  const gpuScore = getGpuScore(gpu)

  const difference = Math.abs(cpuScore - gpuScore)
  return Math.min((difference / Math.max(cpuScore, gpuScore)) * 100, 100)
}

function getCpuScore(cpu: string): number {
  if (cpu.includes("i9-13900K")) return 125
  if (cpu.includes("i7-13700K")) return 110
  if (cpu.includes("i5-13600K")) return 95
  if (cpu.includes("i5-12400F")) return 85
  if (cpu.includes("7900X")) return 120
  if (cpu.includes("7700X")) return 108
  if (cpu.includes("5800X3D")) return 105
  if (cpu.includes("5600X")) return 88
  return 80
}

function getGpuScore(gpu: string): number {
  if (gpu.includes("RTX 4090")) return 130
  if (gpu.includes("RTX 4080")) return 115
  if (gpu.includes("RTX 4070")) return 95
  if (gpu.includes("RTX 3080")) return 105
  if (gpu.includes("RTX 3070")) return 90
  if (gpu.includes("RTX 3060")) return 70
  if (gpu.includes("RX 7800 XT")) return 100
  if (gpu.includes("RX 7700 XT")) return 92
  return 75
}
