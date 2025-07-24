'use client';

import { useState, useEffect } from 'react';
import { browserSupabase } from '@/utils/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, XCircle, AlertTriangle, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface Component { id: number; name: string; [key:string]: any }
interface CompatibilityResult {
  isCompatible: boolean;
  issues: string[];
  warnings: string[];
  recommendations: string[];
  aiSuggestions?: Record<string, string>;
}

export default function CompatibilityChecker() {
  const [options, setOptions] = useState<Record<string, Component[]>>({
    cpu: [], motherboard: [], ram: [], gpu: [], storage: [], psu: [], case: []
  });
  const [sel, setSel] = useState<Record<string,string>>({
    cpu: '', motherboard: '', ram: '', gpu: '', storage: '', psu: '', case: ''
  });
  const [loadingOpts, setLoadingOpts] = useState(true);
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<CompatibilityResult|null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [
          cpus,
          motherboards,
          ram,
          gpus,
          storage,
          psu,
          cases,
        ] = await Promise.all([
          browserSupabase.from('cpus').select('id,name,socket,tdp').order('name'),
          browserSupabase.from('motherboards').select('id,name,socket,ram_type,form_factor').order('name'),
          browserSupabase.from('ram_modules').select('id,name,type,capacity').order('name'),
          browserSupabase.from('gpus').select('id,name,length,tdp').order('name'),
          browserSupabase.from('storage_devices').select('id,name,type,interface').order('name'),
          browserSupabase.from('power_supplies').select('id,name,wattage').order('name'),
          browserSupabase.from('cases').select('id,name,form_factor,max_gpu_length').order('name'),
        ]);

        setOptions({
          cpu: cpus.data||[],
          motherboard: motherboards.data||[],
          ram: ram.data||[],
          gpu: gpus.data||[],
          storage: storage.data||[],
          psu: psu.data||[],
          case: cases.data||[],
        });
      } catch (error) {
        console.error('Error loading components:', error);
      } finally {
        setLoadingOpts(false);
      }
    })();
  }, []);

  const handleChange = (k:string, v:string) => {
    setSel(prev => ({ ...prev, [k]: v }));
  };

  const check = async () => {
    if (Object.values(sel).filter(Boolean).length < 3) {
      alert('Selecciona al menos 3 componentes');
      return;
    }
    setChecking(true);
    try {
      const res = await fetch('/api/check-compatibility', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify(sel),
      });
      const data: CompatibilityResult = await res.json();
      setResult(data);
    } catch (e) {
      console.error('Error verifying:', e);
      alert('Error al verificar compatibilidad.');
    } finally {
      setChecking(false);
    }
  };

  const labels: Record<string,string> = {
    cpu:'CPU', motherboard:'Motherboard', ram:'RAM', gpu:'GPU',
    storage:'Almacenamiento', psu:'Fuente de Poder', case:'Gabinete'
  };

  if (loadingOpts) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-100">
        <Card className="w-96">
          <CardContent className="py-12 text-center">
            <Loader2 className="animate-spin mx-auto mb-4" />
            <p>Cargando componentes...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-purple-50 to-pink-100">
      <Button asChild variant="ghost">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver al Inicio
        </Link>
      </Button>

      <Card className="my-8">
        <CardHeader>
          <CardTitle>Verificador de Compatibilidad</CardTitle>
        </CardHeader>
        <CardContent className="grid lg:grid-cols-3 gap-6">
          {Object.entries(options).map(([key, opts]) => (
            <div key={key}>
              <label className="block mb-1">{labels[key]}</label>
              <Select value={sel[key]} onValueChange={v => handleChange(key, v)}>
                <SelectTrigger><SelectValue placeholder={`Selecciona ${labels[key]}`} /></SelectTrigger>
                <SelectContent>
                  {opts.map(o => (
                    <SelectItem key={o.id} value={o.id.toString()}>{o.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </CardContent>
        <CardContent className="text-center">
          <Button onClick={check} disabled={checking}>
            {checking ? 'Verificando...' : 'Verificar Compatibilidad'}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="my-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {result.isCompatible
                ? <CheckCircle className="h-6 w-6 text-green-600" />
                : <XCircle className="h-6 w-6 text-red-600" />}
              {result.isCompatible ? 'Todos los componentes son compatibles' : 'Se han detectado problemas'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.issues.length > 0 && (
              <Alert variant="destructive">
                <XCircle />
                <AlertDescription>
                  <ul className="pl-5 list-disc">
                    {result.issues.map((i, idx) => <li key={idx}>{i}</li>)}
                  </ul>
                </AlertDescription>
              </Alert>
            )}
            {result.warnings.length > 0 && (
              <Alert>
                <AlertTriangle />
                <AlertDescription>
                  <ul className="pl-5 list-disc">
                    {result.warnings.map((w, idx) => <li key={idx}>{w}</li>)}
                  </ul>
                </AlertDescription>
              </Alert>
            )}
            {result.recommendations.length > 0 && (
              <div className="p-4 bg-blue-50 rounded">
                <ul className="pl-5 list-disc text-blue-700">
                  {result.recommendations.map((r, idx) => <li key={idx}>{r}</li>)}
                </ul>
              </div>
            )}

            {/* ——— BLOQUE DE SUGERENCIA DE IA ——— */}
            {result.aiSuggestions?.motherboard && (
              <div className="p-4 bg-purple-50 rounded">
                <h4 className="text-lg text-purple-800 mb-2">Sugerencia de IA</h4>
                <p className="text-sm text-gray-700">
                  {result.aiSuggestions.motherboard}
                </p>
              </div>
            )}
            {/* ———————————————————————————————— */}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
