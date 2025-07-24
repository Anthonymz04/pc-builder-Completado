"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Cpu, Monitor, ArrowLeft, AlertTriangle, CheckCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import { browserSupabase } from "@/utils/supabase/client"  // ← usa browserSupabase

interface Component {
  id: number
  name: string
  performance_score: number
}

export default function BottleneckCalculator() {
  const [selectedCpu, setSelectedCpu] = useState("")
  const [selectedGpu, setSelectedGpu] = useState("")
  const [cpuOptions, setCpuOptions] = useState<Component[]>([])
  const [gpuOptions, setGpuOptions] = useState<Component[]>([])
  const [loading, setLoading] = useState(true)
  const [result, setResult] = useState<{
    bottleneck: number
    component: string
    recommendation: string
    severity: "low" | "medium" | "high"
  } | null>(null)

  useEffect(() => {
    loadComponents()
  }, [])

  const loadComponents = async () => {
    try {
      const { data: cpus, error: cpuError } = await browserSupabase
        .from("cpus")
        .select("id, name, performance_score")
        .order("performance_score", { ascending: false })
      if (cpuError) throw cpuError

      const { data: gpus, error: gpuError } = await browserSupabase
        .from("gpus")
        .select("id, name, performance_score")
        .order("performance_score", { ascending: false })
      if (gpuError) throw gpuError

      setCpuOptions(cpus || [])
      setGpuOptions(gpus || [])
    } catch (error) {
      console.error("Error loading components:", error)
      // Fallback hardcodeado
      setCpuOptions([
        { id: 1, name: "Intel Core i5-12400F", performance_score: 85 },
        { id: 2, name: "Intel Core i5-13600K", performance_score: 95 },
        { id: 3, name: "Intel Core i7-12700K", performance_score: 100 },
        { id: 4, name: "Intel Core i7-13700K", performance_score: 110 },
        { id: 5, name: "Intel Core i9-13900K", performance_score: 125 },
        { id: 6, name: "AMD Ryzen 5 5600X", performance_score: 88 },
        { id: 7, name: "AMD Ryzen 5 7600X", performance_score: 92 },
        { id: 8, name: "AMD Ryzen 7 5800X3D", performance_score: 105 },
        { id: 9, name: "AMD Ryzen 7 7700X", performance_score: 108 },
        { id: 10, name: "AMD Ryzen 9 7900X", performance_score: 120 },
      ])
      setGpuOptions([
        { id: 1, name: "NVIDIA RTX 3060", performance_score: 70 },
        { id: 2, name: "NVIDIA RTX 3060 Ti", performance_score: 80 },
        { id: 3, name: "NVIDIA RTX 3070", performance_score: 90 },
        { id: 4, name: "NVIDIA RTX 3080", performance_score: 105 },
        { id: 5, name: "NVIDIA RTX 4060", performance_score: 75 },
        { id: 6, name: "NVIDIA RTX 4070", performance_score: 95 },
        { id: 7, name: "NVIDIA RTX 4080", performance_score: 115 },
        { id: 8, name: "AMD RX 6600 XT", performance_score: 75 },
        { id: 9, name: "AMD RX 6700 XT", performance_score: 85 },
        { id: 10, name: "AMD RX 7600", performance_score: 78 },
        { id: 11, name: "AMD RX 7700 XT", performance_score: 92 },
        { id: 12, name: "AMD RX 7800 XT", performance_score: 100 },
      ])
    } finally {
      setLoading(false)
    }
  }

  const calculateBottleneck = () => {
    const cpu = cpuOptions.find((c) => c.id.toString() === selectedCpu)
    const gpu = gpuOptions.find((g) => g.id.toString() === selectedGpu)
    if (!cpu || !gpu) return

    const diff = Math.abs(cpu.performance_score - gpu.performance_score)
    const pct = Math.min((diff / Math.max(cpu.performance_score, gpu.performance_score)) * 100, 100)

    let severity: "low" | "medium" | "high" = "low"
    let component = ""
    let recommendation = ""

    if (pct < 10) {
      severity = "low"
      component = "Ninguno"
      recommendation = "¡Excelente combinación! Tus componentes están bien balanceados."
    } else if (pct < 25) {
      severity = "medium"
      if (cpu.performance_score < gpu.performance_score) {
        component = "CPU"
        recommendation = "Tu CPU podría limitar ligeramente el rendimiento de tu GPU."
      } else {
        component = "GPU"
        recommendation = "Tu GPU podría no aprovechar completamente tu CPU."
      }
    } else {
      severity = "high"
      if (cpu.performance_score < gpu.performance_score) {
        component = "CPU"
        recommendation = "Tu CPU limitará significativamente el rendimiento de tu GPU."
      } else {
        component = "GPU"
        recommendation = "Tu GPU no aprovechará el potencial de tu CPU."
      }
    }

    setResult({
      bottleneck: Math.round(pct),
      component,
      recommendation,
      severity,
    })
  }

  const getSeverityColor = (s: "low" | "medium" | "high") =>
    s === "low" ? "text-green-600" : s === "medium" ? "text-yellow-600" : "text-red-600"

  const getSeverityIcon = (s: "low" | "medium" | "high") =>
    s === "low"
      ? <CheckCircle className="h-5 w-5 text-green-600"/>
      : <AlertTriangle className={`h-5 w-5 ${s==="medium"?"text-yellow-600":"text-red-600"}`}/>

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="py-12 text-center">
            <Loader2 className="animate-spin mx-auto mb-4"/>
            <p>Cargando componentes...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Button asChild variant="ghost">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4"/> Volver al Inicio
            </Link>
          </Button>
        </div>

        <Card className="mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold flex items-center justify-center gap-3">
              <Cpu className="h-8 w-8 text-blue-600"/> Calculadora de Cuello de Botella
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
                <Cpu className="h-5 w-5"/> Selecciona tu CPU
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedCpu} onValueChange={setSelectedCpu}>
                <SelectTrigger><SelectValue placeholder="Elige tu procesador"/></SelectTrigger>
                <SelectContent>
                  {cpuOptions.map(c => (
                    <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5"/> Selecciona tu GPU
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedGpu} onValueChange={setSelectedGpu}>
                <SelectTrigger><SelectValue placeholder="Elige tu tarjeta gráfica"/></SelectTrigger>
                <SelectContent>
                  {gpuOptions.map(g => (
                    <SelectItem key={g.id} value={g.id.toString()}>{g.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mb-8">
          <Button onClick={calculateBottleneck} disabled={!selectedCpu || !selectedGpu} size="lg" className="bg-blue-600 hover:bg-blue-700">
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
                  <span className={`text-4xl font-bold ${getSeverityColor(result.severity)}`}>{result.bottleneck}%</span>
                </div>
                <div className="w-full max-w-md mx-auto mb-4">
                  <div className="bg-gray-200 rounded-full h-4">
                    <div
                      className={`h-4 rounded-full transition-all duration-500 ${
                        result.severity === "low" ? "bg-green-500" :
                        result.severity === "medium" ? "bg-yellow-500" : "bg-red-500"
                      }`}
                      style={{ width: `${Math.min(result.bottleneck, 100)}%` }}
                    />
                  </div>
                </div>
                <p className="text-lg text-gray-600">Cuello de botella estimado</p>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4"/>
                <AlertDescription className="text-base">
                  <strong>Componente limitante:</strong> {result.component}<br/>
                  <strong>Recomendación:</strong> {result.recommendation}
                </AlertDescription>
              </Alert>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">¿Qué significa esto?</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• <strong>0-10%:</strong> Combinación excelente, rendimiento óptimo</li>
                  <li>• <strong>10-25%:</strong> Ligero cuello de botella, buen rendimiento general</li>
                  <li>• <strong>25%+:</strong> Cuello de botella significativo, considera actualizar</li>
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
                <p className="text-sm text-gray-600">Un cuello de botella del 10-15% es aceptable. Prioriza una GPU potente.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Para Gaming 1440p/4K:</h4>
                <p className="text-sm text-gray-600">Mantén el cuello de botella bajo 10%. Ambos componentes deben ser de gama alta.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Para Streaming:</h4>
                <p className="text-sm text-gray-600">Un CPU más potente es crucial. Considera procesadores con más núcleos.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Para Edición de Video:</h4>
                <p className="text-sm text-gray-600">Balance entre CPU y GPU. Ambos son importantes para renderizado.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
