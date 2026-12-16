# Next.js

A modern Next.js 15 application built with TypeScript and Tailwind CSS.

## 🚀 Features

- **Next.js 15** - Latest version with improved performance and features
- **React 19** - Latest React version with enhanced capabilities
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development

## 🛠️ Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
```

2. Start the development server:

```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:4028](http://localhost:4028) with your browser to see the result.

## Banners de inicio

La portada consulta `GET /main-promotions/` desde el servidor web y usa `results` de la respuesta paginada. La URL base es `http://127.0.0.1:8000/api/v1` en desarrollo y `https://surnova-api.vercel.app/api/v1` en producción. Puedes cambiarla con `SURNOVA_API_URL` en el entorno correspondiente. Las imágenes públicas devueltas por la API se cargan directamente desde su URL.

Activa una promoción con imagen, producto y variante activos en Django Admin para verla en el carrusel. Si la API devuelve una lista vacía o no está disponible, la portada muestra un enlace al catálogo.

## 📁 Project Structure

```
nextjs/
├── public/             # Static assets
├── src/
│   ├── app/            # App router components
│   │   ├── layout.tsx  # Root layout component
│   │   └── page.tsx    # Main page component
│   ├── components/     # Reusable UI components
│   ├── styles/         # Global styles and Tailwind configuration
├── next.config.mjs     # Next.js configuration
├── package.json        # Project dependencies and scripts
├── postcss.config.js   # PostCSS configuration
└── tailwind.config.js  # Tailwind CSS configuration

```

## 🧩 Page Editing

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## 🎨 Styling

This project uses Tailwind CSS for styling with the following features:

- Utility-first approach for rapid development
- Custom theme configuration
- Responsive design utilities
- PostCSS and Autoprefixer integration

## 📦 Available Scripts

- `npm run dev` - Start development server on port 4028
- `npm run build` - Build the application for production
- `npm run start` - Start the development server
- `npm run serve` - Start the production server
- `npm run lint` - Run ESLint to check code quality
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier

## 📱 Deployment

Build the application for production:

```bash
npm run build
```

## SURNOVA TECH · Divisiones empresariales

La tienda conserva la ruta principal. El menú, las tarjetas, el pie y el mapa del sitio
usan `src/lib/divisions.ts`. La ruta `src/app/[division]/page.tsx` genera las cinco páginas
admitidas. Las divisiones con líneas previstas se muestran en desarrollo.

En `/solutions`, el diagnóstico valida siete campos y permite revisar el borrador.
Al abrir WhatsApp, los datos se incluyen en el enlace al número configurado en
`src/lib/site.ts`. El usuario debe enviar el mensaje allí. La cotización de la portada
también abre WhatsApp. La web no guarda solicitudes ni confirma su recepción.

Queda pendiente conectar un endpoint de solicitudes cuando exista. Deberá validar los
datos en el servidor, gestionar los errores y confirmar la recepción antes de mostrar
un mensaje de éxito. No se incluyen credenciales en el frontend.

### Imagen de Solutions

Se creó `public/assets/images/solutions.png` con la herramienta integrada de generación
de imágenes. Se usó el siguiente prompt.

> Fotografía editorial horizontal 4:3 de dos profesionales latinoamericanos de ingeniería de software revisando una aplicación empresarial en una oficina moderna. Primer plano de una laptop con un panel de datos y un monitor con código, luz natural lateral, tonos azul nocturno y detalles lima. Sin logos ni textos superpuestos.

## 📚 Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial

You can check out the [Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
