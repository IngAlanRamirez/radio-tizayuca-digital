# Generar Imagen Open Graph

He creado los archivos necesarios para generar la imagen Open Graph. Tienes varias opciones:

## Opción 1: Usar el Servidor de Desarrollo (Más Fácil) ⭐

### Paso 1: Iniciar el servidor
```bash
npm run dev
```

### Paso 2: Abrir la página de preview
Abre en tu navegador: `http://localhost:4321/og-image-preview`

### Paso 3: Tomar Screenshot
1. Ajusta el zoom del navegador al 100%
2. Usa Chrome DevTools:
   - Presiona `F12` o `Cmd+Option+I`
   - Presiona `Cmd+Shift+P` (Mac) o `Ctrl+Shift+P` (Windows)
   - Escribe "Capture screenshot" y selecciona la opción
   - O usa `Cmd+Shift+P` → "Capture full size screenshot"
3. Guarda la imagen como `og-image.jpg` en la carpeta `public/`

## Opción 2: Usar el Script Automático

### Paso 1: Instalar Puppeteer
```bash
npm install --save-dev puppeteer
```

### Paso 2: Ejecutar el script
```bash
npm run generate:og
```

Esto generará automáticamente `public/og-image.jpg` (1200x630px) desde el archivo HTML.

## Opción 2: Generar Manualmente

### Paso 1: Abrir el HTML
Abre el archivo `public/og-image.html` en tu navegador.

### Paso 2: Tomar Screenshot
1. Ajusta el zoom del navegador para que la imagen se vea completa
2. Usa herramientas como:
   - **Chrome DevTools**: F12 → Cmd+Shift+P → "Capture screenshot"
   - **Extensiones del navegador**: "Full Page Screen Capture" o similar
   - **Herramientas del sistema**: Cmd+Shift+4 (Mac) o Snipping Tool (Windows)

### Paso 3: Guardar como JPG
- Guarda la imagen como `og-image.jpg` en la carpeta `public/`
- Asegúrate de que tenga exactamente 1200x630px
- Optimiza la imagen si es necesario (puedes usar herramientas online como TinyPNG)

## Opción 3: Usar Herramientas Online

1. Abre `public/og-image.html` en tu navegador
2. Usa herramientas online como:
   - [htmlcsstoimage.com](https://htmlcsstoimage.com/)
   - [screenshotapi.net](https://screenshotapi.net/)
   - [urlbox.io](https://www.urlbox.io/)

## Verificar la Imagen

Una vez generada, verifica que:
- ✅ Tamaño: 1200x630px
- ✅ Formato: JPG o PNG
- ✅ Ubicación: `public/og-image.jpg`
- ✅ Tamaño de archivo: < 1MB (idealmente < 300KB)

## Actualizar la URL en BaseLayout

Si cambias la ubicación o nombre del archivo, actualiza la referencia en `src/layouts/BaseLayout.astro`:

```astro
image = `${siteUrl}/og-image.jpg`
```

## Diseño de la Imagen

La imagen incluye:
- 🎨 Fondo oscuro con gradientes (colores de la marca)
- 📻 Logo/icono de radio con efecto glow
- ✨ Título "RADIO TIZAYUCA DIGITAL" con colores neón
- 📝 Subtítulo y tagline
- 🔴 Badge "EN VIVO" con indicador animado

El diseño es consistente con la identidad visual del sitio.
