# 🎓 EDU-NEXUS Frontend

> Interfaz web moderna para el asistente educativo con IA. Genera rúbricas, exámenes, planes de clase y presentaciones basándose en tus sílabos académicos.

[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC.svg)](https://tailwindcss.com/)

---

## 🚀 Características

- 💬 **Chat inteligente** con IA pedagógica
- 📝 **Generación automática** de rúbricas y exámenes
- 🎨 **Presentaciones** con imágenes generadas por IA
- 📚 **Gestión de sílabos** múltiples
- 🎯 **Interfaz moderna** con TailwindCSS
- ⚡ **Respuestas en tiempo real** con streaming

---

## 🛠️ Stack Tecnológico

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19 + TypeScript 5
- **Styling:** TailwindCSS 4
- **Icons:** Lucide React
- **Backend:** FastAPI (Python)
- **Deployment:** Vercel

---

## 📦 Instalación

### **1. Clonar repositorio**

```bash
git clone https://github.com/Hcardenass/nexus-agent-ai-education-frontend.git
cd nexus-agent-ai-education-frontend
```

### **2. Instalar dependencias**

```bash
npm install
# o
yarn install
# o
pnpm install
```

### **3. Configurar variables de entorno**

```bash
cp .env.example .env.local
```

Edita `.env.local` y configura:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000  # URL del backend
```

### **4. Iniciar servidor de desarrollo**

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🔗 Backend

Este frontend requiere el backend de EDU-NEXUS:

- 🖥️ **Repositorio Backend:** [nexus-agent-ai-education](https://github.com/Hcardenass/nexus-agent-ai-education)
- 📚 **Documentación API:** `http://localhost:8000/docs`

---

## 📁 Estructura del Proyecto

```
nexus-agent-ai-education-frontend/
├── src/
│   ├── app/                 # App Router (Next.js 16)
│   │   ├── page.tsx        # Página principal
│   │   └── layout.tsx      # Layout global
│   ├── components/          # Componentes React
│   │   ├── ChatInterface.tsx
│   │   ├── MessageList.tsx
│   │   └── SyllabiSelector.tsx
│   └── lib/                 # Utilidades
│       └── utils.ts
├── public/                  # Archivos estáticos
├── .env.example            # Variables de entorno
├── package.json            # Dependencias
└── README.md               # Este archivo
```

---

## 🚢 Despliegue

### **Vercel (Recomendado)**

1. Push a GitHub
2. Importar en [Vercel](https://vercel.com)
3. Configurar `NEXT_PUBLIC_API_URL`
4. Deploy automático

### **Otras opciones**

- **Netlify:** Compatible con Next.js
- **Railway:** Soporte para Next.js
- **Docker:** `docker build -t edu-nexus-frontend .`

---

## 🔗 Enlaces

- 🖥️ [Backend Repository](https://github.com/Hcardenass/nexus-agent-ai-education)
- 📚 [Next.js Documentation](https://nextjs.org/docs)
- 🎨 [TailwindCSS Documentation](https://tailwindcss.com/docs)

---

## 👨‍💻 Autor

**Hector Adrian Cardenas Camacho**
- 🐙 GitHub: [@Hcardenass](https://github.com/Hcardenass)
- 💼 LinkedIn: [Hector Adrian Cardenas Camacho](https://www.linkedin.com/in/hector-cardenas-camacho-197101169/)

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub!
