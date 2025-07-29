import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Cpu, Zap, CheckCircle, Search, Lightbulb, BookOpen } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Image
                src="/pcbuilderlogo.png"
                alt="Byte-Builder logo"
                width={70}
                height={70}
                className="mr-3"
              />
              <h1 className="text-2xl font-bold text-gray-900">Byte-Builder</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/bottleneck" className="text-gray-600 hover:text-blue-600">
                Calculadora
              </Link>
              <Link href="/assistant" className="text-gray-600 hover:text-blue-600">
                Asistente
              </Link>
              <Link href="/compatibility" className="text-gray-600 hover:text-blue-600">
                Compatibilidad
              </Link>
              <Link href="/prices" className="text-gray-600 hover:text-blue-600">
                Precios
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Construye tu PC Gamer Perfecta</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Herramientas profesionales con IA integrada para ayudarte a seleccionar, verificar compatibilidad y
            encontrar los mejores precios para tu build.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/assistant">
                <Zap className="mr-2 h-5 w-5" />
                Comenzar con IA
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/bottleneck">
                <Cpu className="mr-2 h-5 w-5" />
                Calculadora de Cuello de Botella
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Herramientas Profesionales</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Cpu className="h-12 w-12 text-blue-600 mb-4" />
                <CardTitle>Calculadora de Cuello de Botella</CardTitle>
                <CardDescription>
                  Analiza la compatibilidad entre CPU y GPU para maximizar el rendimiento
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/bottleneck">Calcular Ahora</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Zap className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle>Asistente IA Automático</CardTitle>
                <CardDescription>Ingresa tu presupuesto y obtén recomendaciones personalizadas con IA</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/assistant">Generar Build</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CheckCircle className="h-12 w-12 text-purple-600 mb-4" />
                <CardTitle>Verificador de Compatibilidad</CardTitle>
                <CardDescription>Valida que todos tus componentes sean compatibles entre sí</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/compatibility">Verificar</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Search className="h-12 w-12 text-orange-600 mb-4" />
                <CardTitle>Búsqueda de Precios</CardTitle>
                <CardDescription>Encuentra los mejores precios en tiempo real con enlaces directos</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/prices">Buscar Precios</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Lightbulb className="h-12 w-12 text-yellow-600 mb-4" />
                <CardTitle>Recomendaciones Personalizadas</CardTitle>
                <CardDescription>Consejos adaptados a tu uso específico y preferencias</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/recommendations">Ver Recomendaciones</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BookOpen className="h-12 w-12 text-red-600 mb-4" />
                <CardTitle>Guía de Armado</CardTitle>
                <CardDescription>Instrucciones paso a paso para ensamblar tu PC perfecta</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/guide">Ver Guía</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Image
                src="/pcbuilderlogo.png"
                alt="Byte-Builder logo"
                width={70}
                height={70}
                className="mr-3"
              />
              <h3 className="text-2xl font-bold">Byte-Builder</h3>
            </div>
            <p className="text-gray-400 mb-8">La herramienta definitiva para construir tu PC gamer ideal</p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/bottleneck" className="text-gray-300 hover:text-white">
                Calculadora
              </Link>
              <Link href="/assistant" className="text-gray-300 hover:text-white">
                Asistente IA
              </Link>
              <Link href="/compatibility" className="text-gray-300 hover:text-white">
                Compatibilidad
              </Link>
              <Link href="/prices" className="text-gray-300 hover:text-white">
                Precios
              </Link>
              <Link href="/guide" className="text-gray-300 hover:text-white">
                Guía
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
