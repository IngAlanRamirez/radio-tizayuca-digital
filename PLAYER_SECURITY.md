# Seguridad del Reproductor de Radio

## Protecciones Implementadas

Se han implementado varias capas de protección para el reproductor de radio:

### 1. **Endpoint Proxy (`/api/player-proxy`)**
   - Oculta la URL real del servidor de radio del cliente
   - Verifica que las peticiones vengan solo de dominios permitidos
   - Actúa como intermediario entre el cliente y el servidor de radio

### 2. **Verificación de Origen**
   - Solo permite acceso desde dominios configurados
   - Verifica `Referer`, `Origin` y `Host` headers
   - Rechaza peticiones de dominios no autorizados

### 3. **Iframe con Restricciones**
   - Usa atributo `sandbox` para limitar capacidades del iframe
   - `referrerpolicy` estricto para controlar información compartida
   - Prevención de apertura en nueva pestaña

### 4. **Headers de Seguridad**
   - `X-Frame-Options: SAMEORIGIN` - Solo permite iframe desde mismo origen
   - `X-Content-Type-Options: nosniff` - Previene MIME type sniffing
   - `Referrer-Policy` estricto

## Configuración para Producción

### Paso 1: Actualizar Dominios Permitidos

Edita el archivo `src/pages/api/player-proxy.ts` y actualiza el array `allowedHosts`:

```typescript
const allowedHosts = [
  'localhost',           // Desarrollo
  '127.0.0.1',          // Desarrollo
  'radiotizayuca.com',  // Producción
  'www.radiotizayuca.com', // Producción
  'tudominio.com',      // Agrega tu dominio aquí
];
```

### Paso 2: Variables de Entorno (Opcional pero Recomendado)

Para mayor seguridad, puedes mover la URL del servidor a variables de entorno:

1. Crea un archivo `.env`:
```env
RADIO_SERVER_URL=https://sp3.servidorrprivado.com/cp/widgets/player/?p=8010
ALLOWED_DOMAINS=radiotizayuca.com,www.radiotizayuca.com
```

2. Instala dotenv (si no está instalado):
```bash
npm install dotenv
```

3. Actualiza `player-proxy.ts` para usar variables de entorno

## Limitaciones

⚠️ **Importante**: Sin control del servidor de radio, no es posible bloquear completamente el acceso directo a la URL. Las protecciones implementadas:

✅ **SÍ hacen:**
- Ocultan la URL real del código fuente visible
- Previenen acceso casual desde otras páginas
- Agregan capas de verificación
- Dificultan el uso no autorizado

❌ **NO pueden:**
- Bloquear acceso directo si alguien conoce la URL
- Prevenir ingeniería inversa completa
- Controlar el comportamiento del servidor de radio

## Recomendaciones Adicionales

1. **Rate Limiting**: Considera agregar rate limiting al endpoint proxy
2. **Autenticación**: Para mayor seguridad, podrías requerir autenticación
3. **Monitoreo**: Monitorea el uso del endpoint para detectar abusos
4. **HTTPS**: Asegúrate de usar HTTPS en producción
5. **CORS**: Configura CORS apropiadamente en el servidor

## Uso

El reproductor se carga automáticamente en el `HeaderPlayer`. Para mostrar el player completo en lugar de los controles simplificados, cambia en `HeaderPlayer.astro`:

```astro
const showFullPlayer = true; // Cambiar a true
```

## Testing

Para probar las protecciones:

1. Intenta acceder directamente a `/api/player-proxy` desde otra pestaña - debería denegar acceso
2. Verifica que el iframe solo funciona desde tu dominio
3. Revisa la consola del navegador para ver los mensajes de protección
