// app/assistant/page.tsx

"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Zap,
  ArrowLeft,
  Loader2,
  ExternalLink,
  Cpu,
  Monitor,
  HardDrive,
  Power,
  Printer,
} from "lucide-react";
import Link from "next/link";

interface BuildComponent {
  type: string;
  name: string;
  price: number;
  reason: string;
  amazonLink?: string;
}

interface GeneratedBuild {
  totalPrice: number;
  components: BuildComponent[];
  explanation: string;
  performanceNotes: string;
}

export default function AIAssistant() {
  const [budget, setBudget] = useState("");
  const [usage, setUsage] = useState("");
  const [preferences, setPreferences] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedBuild, setGeneratedBuild] =
    useState<GeneratedBuild | null>(null);
  const [error, setError] = useState("");

  const handleGenerateBuild = async () => {
    if (!budget || !usage) {
      setError("Por favor completa el presupuesto y el uso principal");
      return;
    }
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/generate-build", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budget: parseFloat(budget),
          usage,
          preferences,
        }),
      });

      const text = await response.text();
      let data: any;
      try {
        data = JSON.parse(text);
      } catch {
        console.error("Respuesta no es JSON válido:", text);
        throw new Error(
          `Build devuelta malformada (status ${response.status})`
        );
      }

      if (!response.ok) {
        console.error("Error en /api/generate-build:", {
          status: response.status,
          body: data,
        });
        throw new Error(
          data.error || `Error al generar la build (status ${response.status})`
        );
      }

      // Recalcular totalPrice en base a los componentes reales:
      const comps: BuildComponent[] = data.components.map((c: any) => ({
        ...c,
        price: Number(c.price),
      }));
      const sum = comps.reduce((acc, c) => acc + c.price, 0);
      const build: GeneratedBuild = {
        totalPrice: sum,
        components: comps,
        explanation: data.explanation,
        performanceNotes: data.performanceNotes,
      };
      setGeneratedBuild(build);

    } catch (err: any) {
      console.error("handleGenerateBuild fallo:", err);
      setError(
        err.message || "Error al generar la build. Por favor intenta nuevamente."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadPdf = () => {
    if (!generatedBuild) return;
    const doc = new jsPDF({ unit: "pt", format: "letter" });
    let y = 40;

    doc.setFontSize(18);
    doc.text("Build de PC Gaming", 40, y);
    doc.setFontSize(12);
    y += 30;
    doc.text(
      `Presupuesto total: $${generatedBuild.totalPrice.toLocaleString()}`,
      40,
      y
    );
    y += 20;

    generatedBuild.components.forEach((comp, idx) => {
      doc.text(`${idx + 1}. ${comp.type}: ${comp.name}`, 40, y);
      y += 16;
      doc.text(`   Precio: $${comp.price.toLocaleString()}`, 60, y);
      y += 16;
      doc.text(`   Razón: ${comp.reason}`, 60, y);
      y += 16;
      if (comp.amazonLink) {
        doc.text(`   Ver en Amazon: ${comp.amazonLink}`, 60, y);
        y += 20;
      }
      if (y > 700) {
        doc.addPage();
        y = 40;
      }
    });

    doc.addPage();
    y = 40;
    doc.text("Explicación de la Build:", 40, y);
    y += 16;
    doc.text(generatedBuild.explanation, 40, y, { maxWidth: 500 });
    y += 40;
    doc.text("Notas de Rendimiento:", 40, y);
    y += 16;
    doc.text(generatedBuild.performanceNotes, 40, y, { maxWidth: 500 });

    doc.save("build.pdf");
  };

  const getComponentIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "cpu":
        return <Cpu className="h-4 w-4" />;
      case "gpu":
        return <Monitor className="h-4 w-4" />;
      case "storage":
        return <HardDrive className="h-4 w-4" />;
      case "psu":
        return <Power className="h-4 w-4" />;
      default:
        return <Zap className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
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
              <Zap className="h-8 w-8 text-green-600" />
              Asistente IA para PC Gaming
            </CardTitle>
            <CardDescription className="text-lg">
              Ingresa tu presupuesto y preferencias, y nuestra IA generará la
              build perfecta para ti
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulario */}
          <Card>
            <CardHeader>
              <CardTitle>Configuración de tu Build</CardTitle>
              <CardDescription>
                Completa la información para generar recomendaciones
                personalizadas
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="budget">Presupuesto (USD)</Label>
                <Input
                  id="budget"
                  type="number"
                  placeholder="1500"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="usage">Uso Principal</Label>
                <Select value={usage} onValueChange={setUsage}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona el uso principal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gaming-1080p">Gaming 1080p</SelectItem>
                    <SelectItem value="gaming-1440p">Gaming 1440p</SelectItem>
                    <SelectItem value="gaming-4k">Gaming 4K</SelectItem>
                    <SelectItem value="streaming">Gaming + Streaming</SelectItem>
                    <SelectItem value="content-creation">
                      Creación de Contenido
                    </SelectItem>
                    <SelectItem value="workstation">Estación de Trabajo</SelectItem>
                    <SelectItem value="budget-gaming">Gaming Económico</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="preferences">
                  Preferencias Adicionales (Opcional)
                </Label>
                <Textarea
                  id="preferences"
                  placeholder="Ej: Prefiero AMD, necesito WiFi, quiero RGB, etc."
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleGenerateBuild}
                disabled={isLoading || !budget || !usage}
                className="w-full bg-green-600 hover:bg-green-700"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generando
                    Build...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" /> Generar Build con IA
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Resultado */}
          {generatedBuild && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Build Generada
                  <Badge variant="secondary" className="text-lg font-bold">
                    ${generatedBuild.totalPrice.toLocaleString()}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Configuración optimizada por IA para tus necesidades
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {generatedBuild.components.map((component, index) => (
                  <div key={index} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getComponentIcon(component.type)}
                        <span className="font-semibold">
                          {component.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-green-600">
                          ${component.price.toLocaleString()}
                        </span>
                        {component.amazonLink && (
                          <Button asChild size="sm" variant="outline">
                            <Link
                              href={component.amazonLink}
                              target="_blank"
                            >
                              <ExternalLink className="h-3 w-3" />
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>
                    <p className="font-medium text-sm mb-1">
                      {component.name}
                    </p>
                    <p className="text-xs text-gray-600">
                      {component.reason}
                    </p>
                  </div>
                ))}
{generatedBuild.explanation && (
  <div className="mt-6">
    <h3 className="text-lg font-semibold mb-2">Explicación de la Build</h3>
    <p className="text-sm text-gray-700 whitespace-pre-line">
      {generatedBuild.explanation}
    </p>
  </div>
)}

{generatedBuild.performanceNotes && (
  <div className="mt-4">
    <h3 className="text-lg font-semibold mb-2">Notas de Rendimiento</h3>
    <p className="text-sm text-gray-700 whitespace-pre-line">
      {generatedBuild.performanceNotes}
    </p>
  </div>
)}
                <Button
                  onClick={handleDownloadPdf}
                  className="mt-4 w-full"
                >
                
                  <Printer className="mr-2 h-4 w-4" />
                  Descargar PDF
                </Button>
                <Button asChild className="mt-2 w-full">
                  <Link href="/prices">Buscar Mejores Precios</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Cómo Funciona */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>¿Cómo Funciona Nuestro Asistente IA?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <h4 className="font-semibold mb-2">Análisis Inteligente</h4>
                <p className="text-sm text-gray-600">
                  Nuestra IA analiza tu presupuesto, uso y preferencias para
                  entender tus necesidades exactas.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 font-bold">2</span>
                </div>
                <h4 className="font-semibold mb-2">Optimización Automática</h4>
                <p className="text-sm text-gray-600">
                  Selecciona los componentes más equilibrados y compatibles
                  dentro de tu presupuesto.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <span className="text-purple-600 font-bold">3</span>
                </div>
                <h4 className="font-semibold mb-2">Precios Actualizados</h4>
                <p className="text-sm text-gray-600">
                  Obtiene precios en tiempo real y enlaces directos para comprar
                  cada componente.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
