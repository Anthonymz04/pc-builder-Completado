"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  ArrowLeft,
  ExternalLink,
  Loader2,
} from "lucide-react";
import Link from "next/link";

interface PriceResult {
  title: string;
  price: string;
  condition: string;
  shipping: string;
  location: string;
  url: string;
  imageUrl?: string;
  seller: {
    name: string;
    rating: number;
    feedbackCount: number;
  };
}

export default function PriceSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<PriceResult[]>([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setError("Por favor ingresa un término de búsqueda");
      return;
    }

    setIsLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await fetch("/api/ebay-search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: searchQuery }),
      });

      if (!response.ok) {
        throw new Error("Error en la búsqueda");
      }

      const data = await response.json();
      setResults(data.results || []);
    } catch (err) {
      console.error(err);
      setError("Error al buscar precios. Por favor intenta nuevamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const popularSearches = [
    "RTX 4070",
    "Intel i5-13600K",
    "AMD Ryzen 7 7700X",
    "RTX 3060 Ti",
    "Corsair RM750x",
    "Samsung 980 PRO 1TB",
    "ASUS ROG STRIX B550-F",
    "Corsair Vengeance LPX 16GB",
  ];

  const handlePopularSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100">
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
              <Search className="h-8 w-8 text-orange-600" />
              Búsqueda de Precios en eBay
            </CardTitle>
            <CardDescription className="text-lg">
              Encuentra los mejores precios para componentes de PC en tiempo real
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Buscar Componente</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Ej: RTX 4070, Intel i5-13600K, Samsung SSD..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && handleSearch()
                }
                className="flex-1"
              />
              <Button
                onClick={handleSearch}
                disabled={isLoading}
                className="bg-orange-600 hover:bg-orange-700"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4" />
                )}
              </Button>
            </div>

            {error && (
              <div className="text-red-600 text-sm">{error}</div>
            )}

            <div>
              <p className="text-sm text-gray-600 mb-2">
                Búsquedas populares:
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <Button
                    key={term}
                    variant="outline"
                    size="sm"
                    onClick={() => handlePopularSearch(term)}
                  >
                    {term}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {isLoading && (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                <p>Buscando los mejores precios en eBay...</p>
              </div>
            </CardContent>
          </Card>
        )}

        {results.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">
                Resultados para "{searchQuery}" ({results.length})
              </h3>
              <Badge variant="secondary">
                Actualizado hace pocos segundos
              </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {results.map((item, idx) => (
                <Card
                  key={idx}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {item.imageUrl && (
                        <div className="flex-shrink-0">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm mb-2 line-clamp-2">
                          {item.title}
                        </h4>

                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg font-bold text-green-600">
                            {item.price}
                          </span>
                          <Badge
                            variant={
                              item.condition === "New" ? "default" : "secondary"
                            }
                          >
                            {item.condition}
                          </Badge>
                        </div>

                        <div className="text-xs text-gray-600 space-y-1">
                          <p>📦 {item.shipping}</p>
                          <p>📍 {item.location}</p>
                          <div className="flex items-center gap-1">
                            <span>👤 {item.seller.name}</span>
                            <span>⭐ {item.seller.rating}%</span>
                            <span>({item.seller.feedbackCount})</span>
                          </div>
                        </div>

                        <Separator className="my-3" />

                        <Button asChild size="sm" className="w-full">
                          <Link
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Ver en eBay
                            <ExternalLink className="ml-2 h-3 w-3" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {!isLoading && results.length === 0 && searchQuery && (
          <Card>
            <CardContent className="py-12 text-center">
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">
                No se encontraron resultados para "{searchQuery}". Intenta con
                términos más específicos.
              </p>
            </CardContent>
          </Card>
        )}

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Consejos para Mejores Búsquedas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Términos Efectivos:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Usa el modelo exacto: "RTX 4070"</li>
                  <li>• Incluye la marca: "ASUS RTX 4070"</li>
                  <li>• Especifica capacidad: "Samsung 980 PRO 1TB"</li>
                  <li>• Agrega "gaming" para componentes específicos</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Filtros Útiles:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Revisa la reputación del vendedor</li>
                  <li>• Considera los costos de envío</li>
                  <li>• Verifica la ubicación para tiempos de entrega</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
