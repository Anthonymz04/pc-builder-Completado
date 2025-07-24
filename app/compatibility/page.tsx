"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, AlertTriangle, ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"

interface CompatibilityResult {
  isCompatible: boolean
  issues: string[]
  warnings: string[]
  recommendations: string[]
}

export default function CompatibilityChecker() {
  const [selectedComponents, setSelectedComponents] = useState({
    cpu: "",
    motherboard: "",
    ram: "",
    gpu: "",
    storage: "",
    psu: "",
    case: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<CompatibilityResult | null>(null)

  const handleComponentChange = (component: string, value: string) => {
    setSelectedComponents((prev) => ({
      ...prev,
      [component]: value,
    }))
  }

  const checkCompatibility = async () => {
    const selectedCount = Object.values(selectedComponents).filter(Boolean).length
    if (selectedCount < 3) {
      alert("Selecciona al menos 3 componentes para verificar compatibilidad")
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("/api/check-compatibility", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(selectedComponents),
      })

      if (!response.ok) {
        throw new Error("Error al verificar compatibilidad")
      }

      const data = await response.json()
      setResult(data)
    } catch (error) {
      console.error("Error:", error)
      alert("Error al verificar compatibilidad. Por favor intenta nuevamente.")
    } finally {
      setIsLoading(false)
    }
  }

  const componentOptions = {
    cpu: [
      "Intel Core i5-12400F",
      "Intel Core i5-13600K",
      "Intel Core i7-12700K",
      "Intel Core i7-13700K",
      "Intel Core i9-13900K",
      "AMD Ryzen 5 5600X",
      "AMD Ryzen 5 7600X",
      "AMD Ryzen 7 5800X3D",
      "AMD Ryzen 7 7700X",
      "AMD Ryzen 9 7900X",
    ],
    motherboard: [
      "ASUS ROG STRIX B550-F",
      "MSI MAG B550 TOMAHAWK",
      "ASUS TUF Gaming X570-PLUS",
      "MSI MPG X570 GAMING PLUS",
      "ASUS PRIME B660M-A",
      "MSI PRO B660M-A",
      "ASUS ROG STRIX Z690-E",
      "MSI MAG Z690 TOMAHAWK",
      "GIGABYTE B550 AORUS ELITE",
      "ASRock B550M PRO4",
    ],
    ram: [
      "Corsair Vengeance LPX 16GB DDR4-3200",
      "G.Skill Ripjaws V 16GB DDR4-3600",
      "Corsair Vengeance RGB Pro 32GB DDR4-3200",
      "G.Skill Trident Z Neo 32GB DDR4-3600",
      "Corsair Dominator Platinum RGB 32GB DDR4-3200",
      "Kingston Fury Beast 16GB DDR5-5600",
      "Corsair Vengeance DDR5-5600 32GB",
      "G.Skill Trident Z5 RGB 32GB DDR5-6000",
      "Crucial Ballistix 16GB DDR4-3200",
      "TeamGroup T-Force Delta RGB 16GB DDR4-3200",
    ],
    gpu: [
      "NVIDIA RTX 3060",
      "NVIDIA RTX 3060 Ti",
      "NVIDIA RTX 3070",
      "NVIDIA RTX 3080",
      "NVIDIA RTX 4060",
      "NVIDIA RTX 4070",
      "NVIDIA RTX 4080",
      "AMD RX 6600 XT",
      "AMD RX 6700 XT",
      "AMD RX 7600",
      "AMD RX 7700 XT",
      "AMD RX 7800 XT",
    ],
    storage: [
      "Samsung 980 PRO 1TB NVMe SSD",
      "WD Black SN850 1TB NVMe SSD",
      "Crucial MX4 1TB SATA SSD",
      "Samsung 970 EVO Plus 500GB NVMe SSD",
      "WD Blue 1TB SATA SSD",
      "Seagate Barracuda 2TB HDD",
      "WD Black 1TB HDD",
      "Samsung 980 500GB NVMe SSD",
      "Kingston NV2 1TB NVMe SSD",
      "Crucial P3 1TB NVMe SSD",
    ],
    psu: [
      "Corsair RM750x 750W 80+ Gold",
      "EVGA SuperNOVA 650 G5 650W 80+ Gold",
      "Seasonic Focus GX-850 850W 80+ Gold",
      "Corsair CV650 650W 80+ Bronze",
      "EVGA BR 600W 80+ Bronze",
      "Seasonic Focus PX-750 750W 80+ Platinum",
      "Corsair HX1000 1000W 80+ Platinum",
      "EVGA SuperNOVA 850 G6 850W 80+ Gold",
      "Seasonic Prime TX-1000 1000W 80+ Titanium",
      "Corsair SF750 750W 80+ Platinum SFX",
    ],
    case: [
      "NZXT H510 Mid Tower",
      "Corsair 4000D Airflow Mid Tower",
      "Fractal Design Meshify C Mid Tower",
      "Lian Li PC-O11 Dynamic Mid Tower",
      "Cooler Master MasterBox TD500 Mesh",
      "Phanteks Eclipse P400A Mid Tower",
      "be quiet! Pure Base 500DX Mid Tower",
      "Corsair iCUE 5000X RGB Mid Tower",
      "NZXT H7 Flow Mid Tower",
      "Fractal Design Define 7 Mid Tower",
    ],
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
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
              <CheckCircle className="h-8 w-8 text-purple-600" />
              Verificador de Compatibilidad
            </CardTitle>
            <CardDescription className="text-lg">
              Selecciona tus componentes y verifica que sean compatibles entre sí
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {Object.entries(componentOptions).map(([component, options]) => (
            <Card key={component}>
              <CardHeader>
                <CardTitle className="capitalize text-lg">
                  {component === "cpu"
                    ? "CPU"
                    : component === "gpu"
                      ? "GPU"
                      : component === "ram"
                        ? "RAM"
                        : component === "psu"
                          ? "Fuente de Poder"
                          : component === "case"
                            ? "Gabinete"
                            : component === "motherboard"
                              ? "Motherboard"
                              : "Almacenamiento"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  value={selectedComponents[component as keyof typeof selectedComponents]}
                  onValueChange={(value) => handleComponentChange(component, value)}
                >
                  <SelectTrigger>
                    <SelectValue
                      placeholder={`Selecciona ${
                        component === "cpu"
                          ? "CPU"
                          : component === "gpu"
                            ? "GPU"
                            : component === "ram"
                              ? "RAM"
                              : component === "psu"
                                ? "fuente"
                                : component === "case"
                                  ? "gabinete"
                                  : component === "motherboard"
                                    ? "motherboard"
                                    : "almacenamiento"
                      }`}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mb-8">
          <Button
            onClick={checkCompatibility}
            disabled={isLoading || Object.values(selectedComponents).filter(Boolean).length < 3}
            size="lg"
            className="bg-purple-600 hover:bg-purple-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verificando Compatibilidad...
              </>
            ) : (
              <>
                <CheckCircle className="mr-2 h-4 w-4" />
                Verificar Compatibilidad
              </>
            )}
          </Button>
        </div>

        {result && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {result.isCompatible ? (
                  <>
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <span className="text-green-600">Componentes Compatibles</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-6 w-6 text-red-600" />
                    <span className="text-red-600">Problemas de Compatibilidad Detectados</span>
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.issues.length > 0 && (
                <Alert variant="destructive">
                  <XCircle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Problemas Críticos:</strong>
                    <ul className="mt-2 space-y-1">
                      {result.issues.map((issue, index) => (
                        <li key={index}>• {issue}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {result.warnings.length > 0 && (
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Advertencias:</strong>
                    <ul className="mt-2 space-y-1">
                      {result.warnings.map((warning, index) => (
                        <li key={index}>• {warning}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {result.recommendations.length > 0 && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 text-blue-800">Recomendaciones:</h4>
                  <ul className="space-y-1 text-blue-700">
                    {result.recommendations.map((recommendation, index) => (
                      <li key={index}>• {recommendation}</li>
                    ))}
                  </ul>
                </div>
              )}

              {result.isCompatible && (
                <div className="flex gap-4 pt-4">
                  <Button asChild variant="outline" className="flex-1 bg-transparent">
                    <Link href="/prices">Buscar Precios</Link>
                  </Button>
                  <Button asChild className="flex-1">
                    <Link href="/assistant">Optimizar con IA</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Guía de Compatibilidad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Aspectos Clave a Verificar:</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Badge variant="outline">Socket</Badge>
                    CPU y Motherboard deben tener el mismo socket
                  </li>
                  <li className="flex items-center gap-2">
                    <Badge variant="outline">RAM</Badge>
                    Tipo de memoria compatible con motherboard
                  </li>
                  <li className="flex items-center gap-2">
                    <Badge variant="outline">Potencia</Badge>
                    PSU debe cubrir el consumo total del sistema
                  </li>
                  <li className="flex items-center gap-2">
                    <Badge variant="outline">Tamaño</Badge>
                    Componentes deben caber en el gabinete
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Consejos Adicionales:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Verifica las dimensiones de la GPU vs el gabinete</li>
                  <li>• Considera el clearance del cooler de CPU</li>
                  <li>• Revisa la cantidad de conectores SATA/M.2</li>
                  <li>• Asegúrate de tener suficientes puertos USB</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
