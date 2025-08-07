# PC Builder Pro - Aplicación Completa para Construcción de PCs Gaming

Una aplicación web completa desarrollada en Next.js que ayuda a los usuarios a construir PCs gaming perfectas con herramientas profesionales, IA integrada y verificación de compatibilidad.

## 🚀 Características Principales

### 🔧 Herramientas Profesionales
- **Calculadora de Cuello de Botella**: Analiza la compatibilidad entre CPU y GPU
- **Asistente IA Automático**: Genera builds personalizadas basadas en presupuesto y uso
- **Verificador de Compatibilidad**: Valida que todos los componentes sean compatibles
- **Búsqueda de Precios**: Encuentra los mejores precios en eBay en tiempo real
- **Recomendaciones Personalizadas**: Consejos adaptados a tu uso específico
- **Guía de Ensamblaje**: Instrucciones paso a paso para construir tu PC

### 🤖 Integración con IA
- Recomendaciones inteligentes usando OpenAI GPT-4
- Análisis automático de compatibilidad
- Optimización de builds según presupuesto y uso

### 💾 Base de Datos Completa
- Catálogo extenso de componentes (CPU, GPU, RAM, etc.)
- Sistema de compatibilidad automática
- Precios actualizados y especificaciones técnicas

### 🛒 Integración con eBay
- Búsqueda de precios en tiempo real
- Enlaces directos para comprar componentes
- Comparación de precios y vendedores

## 🛠️ Tecnologías Utilizadas

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Base de Datos**: Supabase (PostgreSQL)
- **IA**: OpenAI GPT-4 con AI SDK
- **APIs**: eBay Finding API
- **Deployment**: Vercel

## 📦 Instalación

1. **Clona el repositorio**
\`\`\`bash
git clone <repository-url>
cd pc-builder-app
\`\`\`

2. **Instala las dependencias**
\`\`\`bash
npm install
# o
yarn install
# o
pnpm install
\`\`\`

3. **Configura las variables de entorno**
\`\`\`bash
cp .env.example .env.local
\`\`\`

Edita `.env.local` con tus credenciales:
\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase

# Deepseek
DEEPSEEK_API_KEY=tu_clave_de_deepseek

# eBay API
EBAY_CLIENT_ID=tu_app_id_de_ebay
EBAY_CLIENT_SECRET=tu_secret_de_ebay
\`\`\`

4. **Configura la base de datos**
- Crea un proyecto en [Supabase](https://supabase.com)
- Ejecuta los scripts SQL en `scripts/database-schema.sql` y `scripts/sample-data.sql`

5. **Ejecuta la aplicación**
\`\`\`bash
npm run dev
\`\`\`

La aplicación estará disponible en `http://localhost:3000`

## 🔑 Configuración de APIs

### Supabase
1. Crea una cuenta en [Supabase](https://supabase.com)
2. Crea un nuevo proyecto
3. Ve a Settings > API para obtener tu URL y clave anónima
4. Ejecuta los scripts SQL para crear las tablas y datos de ejemplo

### OpenAI
1. Crea una cuenta en [OpenAI](https://platform.openai.com)
2. Ve a API Keys y crea una nueva clave
3. Asegúrate de tener créditos disponibles en tu cuenta

### eBay API
1. Crea una cuenta de desarrollador en [eBay Developers](https://developer.ebay.com)
2. Crea una nueva aplicación
3. Obtén tu App ID de la sección "Application Keys"

## 📁 Estructura del Proyecto


##pc-builder-app/
#├── app/                          # App Router de Next.js
#│   ├── api/                      # API Routes
#│   │   ├── generate-build/       # Generación de builds con IA
#│   │   ├── check-compatibility/  # Verificación de compatibilidad
#│   │   └── ebay-search/          # Búsqueda en eBay
#│   ├── bottleneck/               # Calculadora de cuello de botella
#│   ├── assistant/                # Asistente IA
#│   ├── compatibility/            # Verificador de compatibilidad
#│   ├── prices/                   # Búsqueda de precios
#│   ├── recommendations/          # Recomendaciones personalizadas
#│   ├── guide/                    # Guía de ensamblaje
#│   └── page.tsx                  # Página principal
#├── components/ui/                # Componentes de shadcn/ui
#├── utils/supabase/               # Configuración de Supabase
#├── scripts/                      # Scripts SQL para la base de datos
#└── README.md


## 🎯 Funcionalidades Detalladas

### Calculadora de Cuello de Botella
- Selección de CPU y GPU de una lista extensa
- Cálculo automático del porcentaje de cuello de botella
- Recomendaciones específicas para optimizar el rendimiento
- Consejos según el tipo de uso (gaming, streaming, etc.)

### Asistente IA
- Formulario intuitivo para especificar presupuesto y uso
- Generación automática de builds completas
- Explicaciones detalladas de cada componente seleccionado
- Enlaces directos para comprar en eBay

### Verificador de Compatibilidad
- Selección de múltiples componentes
- Verificación automática de compatibilidad
- Detección de problemas críticos y advertencias
- Recomendaciones para resolver incompatibilidades

### Búsqueda de Precios
- Búsqueda en tiempo real en eBay
- Comparación de precios y condiciones
- Información del vendedor y reputación
- Enlaces directos para comprar

## 🚀 Deployment

### Vercel (Recomendado)
1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en el dashboard de Vercel
3. Deploy automático con cada push

### Otras Plataformas
La aplicación es compatible con cualquier plataforma que soporte Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🆘 Soporte

Si tienes problemas o preguntas:

1. Revisa la documentación
2. Busca en los issues existentes
3. Crea un nuevo issue con detalles del problema

## 🔮 Roadmap

- [ ] Sistema de usuarios y autenticación
- [ ] Guardado de builds personalizadas
- [ ] Comparación de builds
- [ ] Integración con más tiendas online
- [ ] App móvil
- [ ] Sistema de reviews y ratings
- [ ] Calculadora de consumo energético avanzada
- [ ] Simulador de rendimiento en juegos

---

Desarrollado con ❤️ para la comunidad gaming
