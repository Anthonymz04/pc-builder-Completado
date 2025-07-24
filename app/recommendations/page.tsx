"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Lightbulb, ArrowLeft, Monitor, Headphones, Keyboard, Mouse, Gamepad2 } from "lucide-react"
import Link from "next/link"

interface Recommendation {
  category: string
  title: string
  description: string
  components: string[]
  budget: string
  performance: string
  icon: React.ReactNode
}

export default function Recommendations() {
  const [selectedUse, setSelectedUse] = useState("all")
  const [selectedBudget, setSelectedBudget] = useState("all")

  const recommendations: Recommendation[] = [
    {
      category: "Gaming 1080p",
      title: "Build Económica para 1080p",
      description: "Perfecta para juegos en 1080p con configuraciones altas a 60+ FPS",
      components: [
        "AMD Ryzen 5 5600X",
        "NVIDIA RTX 3060 / AMD RX 6600 XT",
        "16GB DDR4-3200",
        "B550 Motherboard",
        "650W 80+ Gold PSU",
      ],
      budget: "$800 - $1,200",
      performance: "1080p High/Ultra 60+ FPS",
      icon: <Monitor className="h-5 w-5" />,
    },
    {
      category: "Gaming 1440p",
      title: "Build Balanceada para 1440p",
      description: "Excelente rendimiento en 1440p con ray tracing en juegos selectos",
      components: [
        "AMD Ryzen 7 7700X / Intel i5-13600K",
        "NVIDIA RTX 4070 / AMD RX 7700 XT",
        "32GB DDR5-5600",
        "B650 / Z690 Motherboard",
        "750W 80+ Gold PSU",
      ],
      budget: "$1,400 - $1,800",
      performance: "1440p High/Ultra 80+ FPS",
      icon: <Monitor className="h-5 w-5" />,
    },
    {
      category: "Gaming 4K",
      title: "Build Premium para 4K",
      description: "Máximo rendimiento para gaming 4K con ray tracing completo",
      components: [
        "Intel i7-13700K / AMD Ryzen 9 7900X",
        "NVIDIA RTX 4080 / RTX 4090",
        "32GB DDR5-6000",
        "Z690 / X670 Motherboard",
        "850W+ 80+ Gold PSU",
      ],
      budget: "$2,200 - $3,500",
      performance: "4K High/Ultra 60+ FPS",
      icon: <Monitor className="h-5 w-5" />,
    },
    {
      category: "Streaming",
      title: "Build para Gaming + Streaming",
      description: "Optimizada para streaming en vivo mientras juegas sin pérdida de rendimiento",
      components: [
        "AMD Ryzen 7 7700X / Intel i7-13700K",
        "NVIDIA RTX 4070 (NVENC)",
        "32GB DDR5-5600",
        "B650 / Z690 Motherboard",
        "750W 80+ Gold PSU",
      ],
      budget: "$1,600 - $2,000",
      performance: "1440p Gaming + 1080p Stream",
      icon: <Monitor className="h-5 w-5" />,
    },
    {
      category: "Content Creation",
      title: "Estación de Trabajo Creativa",
      description: "Ideal para edición de video, renderizado 3D y creación de contenido",
      components: [
        "AMD Ryzen 9 7900X / Intel i9-13900K",
        "NVIDIA RTX 4080 / RTX A4000",
        "64GB DDR5-5600",
        "X670 / Z690 Motherboard",
        "1000W 80+ Gold PSU",
      ],
      budget: "$2,500 - $3,200",
      performance: "4K Video Editing + 3D Render",
      icon: <Monitor className="h-5 w-5" />,
    },
  ]

  const peripheralRecommendations = [
    {
      category: "Monitor",
      items: [
        { name: 'ASUS VG248QE 24" 144Hz', use: "Gaming competitivo 1080p", price: "$200-250" },
        { name: 'LG 27GL850-B 27" 1440p 144Hz', use: "Gaming 1440p balanceado", price: "$350-400" },
        { name: 'Samsung Odyssey G7 32" 1440p 240Hz', use: "Gaming premium curvo", price: "$600-700" },
        { name: 'LG C2 42" OLED 4K 120Hz', use: "Gaming 4K + entretenimiento", price: "$1,200-1,400" },
      ],
      icon: <Monitor className="h-5 w-5" />,
    },
    {
      category: "Audio",
      items: [
        { name: "HyperX Cloud II", use: "Gaming casual", price: "$80-100" },
        { name: "SteelSeries Arctis 7P", use: "Gaming inalámbrico", price: "$150-180" },
        { name: "Audio-Technica ATH-M50x", use: "Música + gaming", price: "$150-200" },
        { name: "Beyerdynamic DT 990 Pro", use: "Audiófilo + gaming", price: "$180-220" },
      ],
      icon: <Headphones className="h-5 w-5" />,
    },
    {
      category: "Teclado",
      items: [
        { name: "Corsair K70 RGB MK.2", use: "Gaming mecánico", price: "$120-150" },
        { name: "Logitech G Pro X", use: "Gaming competitivo", price: "$130-160" },
        { name: "Keychron K2", use: "Trabajo + gaming", price: "$80-100" },
        { name: "Ducky One 2 Mini", use: "60% compacto", price: "$100-120" },
      ],
      icon: <Keyboard className="h-5 w-5" />,
    },
    {
      category: "Mouse",
      items: [
        { name: "Logitech G502 HERO", use: "Gaming versátil", price: "$50-70" },
        { name: "Razer DeathAdder V3", use: "Gaming ergonómico", price: "$70-90" },
        { name: "Finalmouse Ultralight 2", use: "Gaming competitivo", price: "$150-200" },
        { name: "Logitech MX Master 3", use: "Productividad + gaming", price: "$100-120" },
      ],
      icon: <Mouse className="h-5 w-5" />,
    },
    {
      category: "Control",
      items: [
        { name: "Xbox Wireless Controller", use: "Gaming casual PC", price: "$50-60" },
        { name: "PlayStation 5 DualSense", use: "Juegos compatibles", price: "$60-70" },
        { name: "8BitDo Pro 2", use: "Retro + moderno", price: "$45-55" },
        { name: "Razer Wolverine V2", use: "Gaming competitivo", price: "$100-120" },
      ],
      icon: <Gamepad2 className="h-5 w-5" />,
    },
  ]

  const filteredRecommendations = recommendations.filter((rec) => {
    if (selectedUse === "all") return true
    return rec.category.toLowerCase().includes(selectedUse.toLowerCase())
  })

  const filteredPeripherals = peripheralRecommendations.filter((cat) => {
    if (selectedUse === "all") return true
    return cat.category.toLowerCase().includes(selectedUse.toLowerCase())
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100">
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
              <Lightbulb className="h-8 w-8 text-yellow-600" />
              Recomendaciones Personalizadas
            </CardTitle>
            <CardDescription className="text-lg">
              Configuraciones optimizadas y periféricos recomendados según tu uso
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Filtrar por Uso</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedUse} onValueChange={setSelectedUse}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona el uso principal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los usos</SelectItem>
                  <SelectItem value="gaming">Gaming</SelectItem>
                  <SelectItem value="streaming">Streaming</SelectItem>
                  <SelectItem value="content">Creación de Contenido</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Rango de Presupuesto</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedBudget} onValueChange={setSelectedBudget}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona tu presupuesto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los presupuestos</SelectItem>
                  <SelectItem value="budget">Económico ($800-1,200)</SelectItem>
                  <SelectItem value="mid">Medio ($1,200-2,000)</SelectItem>
                  <SelectItem value="high">Alto ($2,000+)</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 mb-12">
          <h3 className="text-2xl font-bold">Configuraciones Recomendadas</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredRecommendations.map((rec, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      {rec.icon}
                      {rec.title}
                    </CardTitle>
                    <Badge variant="secondary">{rec.category}</Badge>
                  </div>
                  <CardDescription>{rec.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Componentes Principales:</h4>
                    <ul className="space-y-1">
                      {rec.components.map((component, idx) => (
                        <li key={idx} className="text-sm flex items-center gap-2">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          {component}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-600">Presupuesto</p>
                      <p className="font-semibold text-green-600">{rec.budget}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Rendimiento</p>
                      <p className="font-semibold">{rec.performance}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button asChild variant="outline" className="flex-1 bg-transparent">
                      <Link href="/assistant">Generar con IA</Link>
                    </Button>
                    <Button asChild className="flex-1">
                      <Link href="/compatibility">Verificar</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold">Periféricos Recomendados</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredPeripherals.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {category.icon}
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.items.map((item, idx) => (
                      <div key={idx} className="border-l-2 border-blue-500 pl-3">
                        <h4 className="font-semibold text-sm">{item.name}</h4>
                        <p className="text-xs text-gray-600 mb-1">{item.use}</p>
                        <p className="text-sm font-medium text-green-600">{item.price}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Consejos Generales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Prioridades por Uso:</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <strong>Gaming 1080p:</strong> GPU &gt; CPU &gt; RAM &gt; Storage
                  </li>
                  <li>
                    <strong>Gaming 1440p/4K:</strong> GPU &gt;&gt; CPU &gt; RAM &gt; Storage
                  </li>
                  <li>
                    <strong>Streaming:</strong> CPU &gt; GPU &gt; RAM &gt; Storage
                  </li>
                  <li>
                    <strong>Creación:</strong> CPU = GPU &gt; RAM &gt;&gt; Storage
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Actualizaciones Futuras:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Comienza con 16GB RAM, actualiza a 32GB después</li>
                  <li>• SSD NVMe de 1TB mínimo para gaming moderno</li>
                  <li>• PSU con 20% más potencia de la necesaria</li>
                  <li>• Motherboard con slots libres para expansión</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
