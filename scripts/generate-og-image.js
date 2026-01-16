/**
 * Script para generar la imagen Open Graph desde el HTML
 * 
 * Requiere: npm install puppeteer
 * 
 * Uso: node scripts/generate-og-image.js
 */

import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');
const htmlPath = join(projectRoot, 'public', 'og-image.html');
const outputPath = join(projectRoot, 'public', 'og-image.jpg');

async function generateOGImage() {
  if (!existsSync(htmlPath)) {
    console.error(`❌ No se encontró el archivo: ${htmlPath}`);
    process.exit(1);
  }

  console.log('🚀 Iniciando generación de imagen Open Graph...');

  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    
    // Configurar viewport para 1200x630 (tamaño estándar OG)
    await page.setViewport({
      width: 1200,
      height: 630,
      deviceScaleFactor: 2 // Para mejor calidad
    });

    // Cargar el HTML
    const fileUrl = `file://${htmlPath}`;
    await page.goto(fileUrl, {
      waitUntil: 'networkidle0'
    });

    // Esperar a que las fuentes se carguen
    await page.waitForTimeout(2000);

    // Capturar screenshot
    await page.screenshot({
      path: outputPath,
      type: 'jpeg',
      quality: 90,
      fullPage: false
    });

    await browser.close();

    console.log(`✅ Imagen Open Graph generada exitosamente: ${outputPath}`);
    console.log(`📐 Tamaño: 1200x630px`);
    console.log(`📁 Ubicación: public/og-image.jpg`);
  } catch (error) {
    console.error('❌ Error al generar la imagen:', error);
    process.exit(1);
  }
}

generateOGImage();
