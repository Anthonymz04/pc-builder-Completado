import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { BookOpen, ArrowLeft, AlertTriangle, CheckCircle, Zap, Shield, Wrench } from "lucide-react"
import Link from "next/link"

export default function BuildGuide() {
  const buildSteps = [
    {
      step: 1,
      title: "Preparación del Área de Trabajo",
      description: "Configura un espacio limpio y organizado para el ensamblaje",
      details: [
        "Mesa amplia y bien iluminada",
        "Pulsera antiestática o toca superficies metálicas regularmente",
        "Destornilladores Phillips de diferentes tamaños",
        "Organiza tornillos en recipientes pequeños",
        "Ten el manual de la motherboard a mano",
      ],
      tips: "Evita alfombras y usa ropa de algodón para reducir electricidad estática",
      time: "10-15 minutos",
    },
    {
      step: 2,
      title: "Instalación de la Fuente de Poder (PSU)",
      description: "Monta la PSU en el gabinete antes de otros componentes",
      details: [
        "Identifica la orientación correcta del ventilador",
        "Ventilador hacia abajo si el gabinete tiene filtro inferior",
        "Ventilador hacia arriba si no hay ventilación inferior",
        "Asegura con 4 tornillos desde la parte trasera",
        "No conectes cables aún, solo monta la unidad",
      ],
      tips: "La etiqueta de la PSU debe quedar hacia afuera para fácil lectura",
      time: "5-10 minutos",
    },
    {
      step: 3,
      title: "Preparación de la Motherboard",
      description: "Instala CPU, RAM y M.2 SSD fuera del gabinete",
      details: [
        "Coloca la motherboard sobre su caja antiestática",
        "Abre el socket del CPU cuidadosamente",
        "Instala el CPU alineando el triángulo dorado",
        "Aplica pasta térmica si no viene preinstalada en el cooler",
        "Instala la RAM en los slots correctos (consulta manual)",
        "Instala el SSD M.2 y asegúralo con el tornillo",
      ],
      tips: "Nunca fuerces componentes. Si no entra fácilmente, verifica la orientación",
      time: "20-30 minutos",
    },
    {
      step: 4,
      title: "Instalación del Cooler de CPU",
      description: "Monta el sistema de refrigeración del procesador",
      details: [
        "Instala el backplate si es necesario",
        "Aplica pasta térmica en cruz o punto central",
        "Monta el cooler siguiendo el patrón de apriete en X",
        "Conecta el cable del ventilador a CPU_FAN",
        "Verifica que el cooler esté firme pero no sobre-apretado",
      ],
      tips: "Menos pasta térmica es mejor que demasiada. Una gota del tamaño de un grano de arroz es suficiente",
      time: "15-20 minutos",
    },
    {
      step: 5,
      title: "Instalación de I/O Shield y Motherboard",
      description: "Monta la placa base en el gabinete",
      details: [
        "Instala el I/O shield en el gabinete (presiona hasta que haga clic)",
        "Instala los standoffs de latón en las posiciones correctas",
        "Coloca la motherboard alineando con el I/O shield",
        "Asegura con tornillos en todos los standoffs",
        "No sobre-aprietes los tornillos",
      ],
      tips: "Verifica que no haya standoffs extra que puedan causar cortocircuitos",
      time: "15-20 minutos",
    },
    {
      step: 6,
      title: "Instalación de Almacenamiento",
      description: "Monta discos duros y SSDs SATA",
      details: [
        'Monta SSDs de 2.5" en las bahías correspondientes',
        'Instala HDDs de 3.5" en las bahías con amortiguadores',
        "Asegura todos los drives con tornillos",
        "Deja espacio para flujo de aire",
        "Planifica el ruteo de cables SATA",
      ],
      tips: "Los SSDs pueden montarse en cualquier orientación, los HDDs deben estar horizontales",
      time: "10-15 minutos",
    },
    {
      step: 7,
      title: "Instalación de la Tarjeta Gráfica",
      description: "Monta la GPU en el slot PCIe principal",
      details: [
        "Remueve las tapas de expansión necesarias del gabinete",
        "Abre el clip del slot PCIe x16",
        "Inserta la GPU firmemente hasta que haga clic",
        "Asegura con tornillos en el bracket trasero",
        "No conectes cables de poder aún",
      ],
      tips: "Asegúrate de que la GPU esté completamente asentada antes de asegurarla",
      time: "10-15 minutos",
    },
    {
      step: 8,
      title: "Conexión de Cables de Poder",
      description: "Conecta todos los cables de alimentación",
      details: [
        "Conecta el cable de 24 pines a la motherboard",
        "Conecta el cable de 8 pines del CPU (esquina superior izquierda)",
        "Conecta cables PCIe a la tarjeta gráfica",
        "Conecta cables SATA a drives de almacenamiento",
        "Conecta cables de ventiladores",
      ],
      tips: "Los conectores tienen forma específica, no fuerces conexiones incorrectas",
      time: "20-25 minutos",
    },
    {
      step: 9,
      title: "Conexión de Cables del Panel Frontal",
      description: "Conecta botones y LEDs del gabinete",
      details: [
        "Identifica los cables: Power SW, Reset SW, Power LED, HDD LED",
        "Consulta el manual de la motherboard para el pinout",
        "Conecta cada cable en la posición correcta",
        "Power SW y Reset SW no tienen polaridad",
        "LEDs sí tienen polaridad (+ y -)",
      ],
      tips: "Estos cables son pequeños y fáciles de confundir. Tómate tu tiempo",
      time: "10-15 minutos",
    },
    {
      step: 10,
      title: "Verificación Final y Primer Encendido",
      description: "Revisa todas las conexiones antes del primer boot",
      details: [
        "Verifica que todos los cables estén conectados",
        "Asegúrate de que no haya tornillos sueltos",
        "Conecta monitor a la tarjeta gráfica (no a la motherboard)",
        "Conecta teclado y mouse",
        "Enciende la PSU y presiona el botón de encendido",
      ],
      tips: "Si no enciende, verifica conexiones de poder y que la RAM esté bien asentada",
      time: "15-20 minutos",
    },
  ]

  const troubleshooting = [
    {
      problem: "La PC no enciende",
      solutions: [
        "Verifica que la PSU esté encendida (switch trasero)",
        "Revisa conexión del cable de 24 pines",
        "Verifica conexión del Power SW",
        "Asegúrate de que la RAM esté completamente insertada",
      ],
    },
    {
      problem: "Enciende pero no hay imagen",
      solutions: [
        "Conecta el monitor a la GPU, no a la motherboard",
        "Verifica que la GPU esté bien asentada",
        "Revisa conexiones de poder de la GPU",
        "Prueba con un solo stick de RAM",
      ],
    },
    {
      problem: "Se enciende y apaga inmediatamente",
      solutions: [
        "Revisa que el cooler de CPU esté conectado",
        "Verifica que no haya cortocircuitos",
        "Asegúrate de que la PSU tenga suficiente potencia",
        "Revisa que todos los standoffs estén correctamente colocados",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100">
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
              <BookOpen className="h-8 w-8 text-red-600" />
              Guía Completa de Ensamblaje
            </CardTitle>
            <CardDescription className="text-lg">
              Instrucciones paso a paso para construir tu PC gamer desde cero
            </CardDescription>
          </CardHeader>
        </Card>

        <Alert className="mb-8">
          <Shield className="h-4 w-4" />
          <AlertDescription>
            <strong>Importante:</strong> Antes de comenzar, asegúrate de tener todos los componentes, herramientas
            necesarias y un área de trabajo adecuada. El ensamblaje completo toma aproximadamente 2-3 horas.
          </AlertDescription>
        </Alert>

        <div className="space-y-6 mb-12">
          {buildSteps.map((step, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <Badge variant="default" className="text-lg px-3 py-1">
                      {step.step}
                    </Badge>
                    {step.title}
                  </CardTitle>
                  <Badge variant="outline">{step.time}</Badge>
                </div>
                <CardDescription className="text-base">{step.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-3">Pasos detallados:</h4>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                <Alert>
                  <Zap className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Consejo:</strong> {step.tips}
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-6 w-6" />
              Herramientas Necesarias
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Herramientas Esenciales:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Destornillador Phillips magnético</li>
                  <li>• Pulsera antiestática (opcional pero recomendada)</li>
                  <li>• Pasta térmica (si no viene con el cooler)</li>
                  <li>• Linterna o lámpara de escritorio</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Útiles Adicionales:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Recipientes pequeños para tornillos</li>
                  <li>• Bridas para organizar cables</li>
                  <li>• Alcohol isopropílico para limpiar pasta térmica</li>
                  <li>• Paños sin pelusa</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-yellow-600" />
              Solución de Problemas Comunes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {troubleshooting.map((issue, index) => (
                <div key={index}>
                  <h4 className="font-semibold text-red-600 mb-2">{issue.problem}</h4>
                  <ul className="space-y-1 ml-4">
                    {issue.solutions.map((solution, idx) => (
                      <li key={idx} className="text-sm flex items-start gap-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                        {solution}
                      </li>
                    ))}
                  </ul>
                  {index < troubleshooting.length - 1 && <Separator className="mt-4" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Después del Primer Encendido</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Configuración Inicial:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Instala el sistema operativo</li>
                  <li>• Actualiza drivers de la motherboard</li>
                  <li>• Instala drivers de la GPU</li>
                  <li>• Configura perfiles de RAM en BIOS</li>
                  <li>• Instala software de monitoreo de temperaturas</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Pruebas Recomendadas:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Stress test de CPU (Prime95)</li>
                  <li>• Stress test de GPU (FurMark)</li>
                  <li>• Test de memoria RAM (MemTest86)</li>
                  <li>• Monitoreo de temperaturas bajo carga</li>
                  <li>• Benchmark de rendimiento general</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
