"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Cpu, Monitor, ArrowLeft, AlertTriangle, CheckCircle } from "lucide-react"
import Link from "next/link"

const cpuOptions = [
  { id: "i5-12400f", name: "Intel Core i5-12400F", score: 85 },
  { id: "i5-13600k", name: "Intel Core i5-13600K", score: 95 },
  { id: "i7-12700k", name: "Intel Core i7-12700K", score: 100 },
  { id: "i7-13700k", name: "Intel Core i7-13700K", score: 110 },
  { id: "i9-13900k", name: "Intel Core i9-13900K", score: 125 },
  { id: "r5-5600x", name: "AMD Ryzen 5 5600X", score: 88 },
  { id: "r5-7600x", name: "AMD Ryzen 5 7600X", score: 92 },
  { id: "r7-5800x3d", name: "AMD Ryzen 7 5800X3D", score: 105 },
  { id: "r7-7700x", name: "AMD Ryzen 7 7700X", score: 108 },
  { id: "r9-7900x", name: "AMD Ryzen 9 7900X", score: 120 },
]

const gpuOptions = [
  { id: "rtx3060", name: "NVIDIA RTX 3060", score: 70 },
  { id: "rtx3060ti", name: "NVIDIA RTX 3060 Ti", score: 80 },
  { id: "rtx3070", name: "NVIDIA RTX 3070", score: 90 },
  { id: "rtx3080", name: "NVIDIA RTX 3080", score: 105 },
  { id: "rtx4060", name: "NVIDIA RTX 4060", score: 75 },
  { id: "rtx4070", name: "NVIDIA RTX 4070", score: 95 },
  { id: "rtx4080", name: "NVIDIA RTX 4080", score: 115 },
  { id: "rx6600xt", name: "AMD RX 6600 XT", score: 75 },
  { id: "rx6700xt", name: "AMD RX 6700 XT", score: 85 },
  { id: "rx7600", name: "AMD RX 7600", score: 78 },
  { id: "rx7700xt", name: "AMD RX 7700 XT", score: 92 },
  { id: "rx7800xt", name: "AMD RX 7800 XT", score: 100 },
]

export default function BottleneckCalculator() {
  const [selectedCpu, setSelectedCpu] = useState("")
  const [selectedGpu, setSelectedGpu] = useState("")
  const [result, setResult] = useState<{
    bottleneck: number
    component: string
    recommendation: string
    severity: "low" | "medium" | "high"
  } | null>(null)

  const calculateBottleneck = () => {
    const cpu = cpuOptions.find((c) => c.id === selectedCpu)
    const gpu = gpuOptions.find((g) => g.id === selectedGpu)

    if (!cpu || !gpu) return

    const cpuScore = cpu.score
    const gpuScore = gpu.score

    const difference = Math.abs(cpuScore - gpuScore)
    const bottleneckPercentage = Math.min((difference / Math.max(cpuScore, gpuScore)) * 100, 100)

    let severity: "low" | "medium" | "high" = "low"
    let recommendation = ""
    let component = ""

    if (bottleneckPercentage < 10) {
      severity = "low"
      recommendation = "¡Excelente combinación! Tus componentes están bien balanceados."
      component = "Ninguno"
    } else if (bottleneckPercentage < 25) {
      severity = "medium"
      if (cpuScore < gpuScore) {
        component = "CPU"
        recommendation =
          "Tu CPU podría limitar ligeramente el rendimiento de tu GPU. Considera actualizar el procesador."
      } else {
        component = "GPU"
        recommendation =
          "Tu GPU podría no aprovechar completamente tu CPU. Una GPU más potente mejoraría el rendimiento."
      }
    } else {
      severity = "high"
      if (cpuScore < gpuScore) {
        component = "CPU"
        recommendation =
          "Tu CPU limitará significativamente el rendimiento de tu GPU. Es recomendable actualizar el procesador."
      } else {
        component = "GPU"
        recommendation = "Tu GPU no aprovechará el potencial de tu CPU. Considera una GPU más potente."
      }
    }

    setResult({
      bottleneck: Math.round(bottleneckPercentage),
      component,
      recommendation,
      severity,
    })
  }

  const getSeverityColor = (severity: "low" | "medium" | "high") => {
    switch (severity) {
      case "low":
        return "text-green-600"
      case "medium":
        return "text-yellow-600"
      case "high":
        return "text-red-600"
    }
  }

  const getSeverityIcon = (severity: "low" | "medium" | "high") => {
    switch (severity) {
      case "low":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "medium":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "high":
        return <AlertTriangle className="h-5 w-5 text-red-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Button asChild variant="ghost">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver al Inicio
            </Link>
          </Button>
        </div>

        <Card className="mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold flex items-center justify-center gap-3">
              <Cpu className="h-8 w-8 text-blue-600" />
              Calculadora de Cuello de Botella
            </CardTitle>
            <CardDescription className="text-lg">
              Analiza la compatibilidad entre tu CPU y GPU para maximizar el rendimiento
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cpu className="h-5 w-5" />
                Selecciona tu CPU
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedCpu} onValueChange={setSelectedCpu}>
                <SelectTrigger>
                  <SelectValue placeholder="Elige tu procesador" />
                </SelectTrigger>
                <SelectContent>
                  {cpuOptions.map((cpu) => (
                    <SelectItem key={cpu.id} value={cpu.id}>
                      {cpu.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                Selecciona tu GPU
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedGpu} onValueChange={setSelectedGpu}>
                <SelectTrigger>
                  <SelectValue placeholder="Elige tu tarjeta gráfica" />
                </SelectTrigger>
                <SelectContent>
                  {gpuOptions.map((gpu) => (
                    <SelectItem key={gpu.id} value={gpu.id}>
                      {gpu.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mb-8">
          <Button
            onClick={calculateBottleneck}
            disabled={!selectedCpu || !selectedGpu}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700"
          >
            Calcular Cuello de Botella
          </Button>
        </div>

        {result && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Resultado del Análisis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  {getSeverityIcon(result.severity)}
                  <span className={`text-4xl font-bold ${getSeverityColor(result.severity)}`}>
                    {result.bottleneck}%
                  </span>
                </div>
                <Progress value={result.bottleneck} className="w-full max-w-md mx-auto mb-4" />
                <p className="text-lg text-gray-600">Cuello de botella estimado</p>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription className="text-base">
                  <strong>Componente limitante:</strong> {result.component}
                  <br />
                  <strong>Recomendación:</strong> {result.recommendation}
                </AlertDescription>
              </Alert>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">¿Qué significa esto?</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>
                    • <strong>0-10%:</strong> Combinación excelente, rendimiento óptimo
                  </li>
                  <li>
                    • <strong>10-25%:</strong> Ligero cuello de botella, buen rendimiento general
                  </li>
                  <li>
                    • <strong>25%+:</strong> Cuello de botella significativo, considera actualizar
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Consejos para Optimizar tu Build</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Para Gaming 1080p:</h4>
                <p className="text-sm text-gray-600">
                  Un cuello de botella del 10-15% es aceptable. Prioriza una GPU potente.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Para Gaming 1440p/4K:</h4>
                <p className="text-sm text-gray-600">
                  Mantén el cuello de botella bajo 10%. Ambos componentes deben ser de gama alta.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Para Streaming:</h4>
                <p className="text-sm text-gray-600">
                  Un CPU más potente es crucial. Considera procesadores con más núcleos.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Para Edición de Video:</h4>
                <p className="text-sm text-gray-600">
                  Balance entre CPU y GPU. Ambos son importantes para renderizado.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
