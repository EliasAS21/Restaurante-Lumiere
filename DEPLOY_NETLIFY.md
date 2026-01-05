# 🚀 Guía de Despliegue en Netlify - Restaurante Lumière

## 📋 Pre-requisitos

- Cuenta en [Netlify](https://www.netlify.com/)
- Cuenta en [GitHub](https://github.com/) (opcional pero recomendado)
- Node.js instalado localmente

---

## 🎯 Método 1: Despliegue Directo (Drag & Drop)

### Paso 1: Construir el Proyecto
```bash
npm run build
```

Esto creará una carpeta `dist/` con los archivos optimizados.

### Paso 2: Subir a Netlify
1. Ve a [Netlify](https://app.netlify.com/)
2. Arrastra la carpeta `dist/` a la zona de "Drop"
3. ¡Listo! Tu sitio estará en línea en segundos

**Ventajas**: Rápido y simple  
**Desventajas**: Debes hacer build y subir manualmente cada vez que hagas cambios

---

## 🔄 Método 2: Despliegue Continuo con GitHub (RECOMENDADO)

### Paso 1: Crear Repositorio en GitHub
```bash
git init
git add .
git commit -m "Initial commit - Restaurante Lumière"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

### Paso 2: Conectar con Netlify
1. Ve a [Netlify](https://app.netlify.com/)
2. Click en "Add new site" → "Import an existing project"
3. Selecciona "GitHub"
4. Autoriza Netlify para acceder a tus repositorios
5. Selecciona tu repositorio

### Paso 3: Configurar Build Settings
Netlify detectará automáticamente la configuración desde `netlify.toml`, pero verifica:

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Branch to deploy**: `main`

### Paso 4: Deploy!
Click en "Deploy site" y espera unos minutos.

**Ventajas**: 
- ✅ Despliegue automático en cada push
- ✅ Preview de pull requests
- ✅ Rollback fácil a versiones anteriores

---

## ⚙️ Configuración Incluida

El archivo `netlify.toml` ya está configurado con:

### 1. **Build Settings**
```toml
[build]
  command = "npm run build"
  publish = "dist"
```

### 2. **SPA Redirects**
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```
Esto asegura que todas las rutas funcionen correctamente en tu SPA.

### 3. **Security Headers**
- `X-Frame-Options`: Previene clickjacking
- `X-Content-Type-Options`: Previene MIME sniffing
- `X-XSS-Protection`: Protección contra XSS
- `Referrer-Policy`: Control de información de referencia

### 4. **Cache Optimization**
- Assets estáticos: 1 año de cache
- JS/CSS: Cache inmutable para mejor performance

---

## 🔧 Variables de Entorno (Opcional)

Si necesitas configurar EmailJS u otras APIs:

1. En Netlify, ve a "Site settings" → "Environment variables"
2. Agrega tus variables:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

3. Actualiza `ReservationModal.tsx` para usar las variables:
```typescript
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
```

---

## 🌐 Dominio Personalizado

### Opción 1: Subdominio de Netlify (Gratis)
1. Ve a "Site settings" → "Domain management"
2. Click en "Options" → "Edit site name"
3. Cambia de `random-name-123.netlify.app` a `lumiere-restaurant.netlify.app`

### Opción 2: Dominio Propio
1. Compra un dominio (ej: `lumiere-restaurant.com`)
2. En Netlify: "Add custom domain"
3. Sigue las instrucciones para configurar DNS
4. Netlify proveerá HTTPS automáticamente (Let's Encrypt)

---

## 📊 Monitoreo y Analytics

### Netlify Analytics (Opcional - Pago)
- Visitas sin cookies
- No afecta performance
- Datos en tiempo real

### Google Analytics (Gratis)
1. Crea una propiedad en Google Analytics
2. Agrega el script en `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🐛 Troubleshooting

### Error: "Build failed"
- Verifica que `package.json` tenga todos los scripts necesarios
- Asegúrate de que `npm run build` funcione localmente

### Error: "Page not found" en rutas
- Verifica que `netlify.toml` esté en la raíz del proyecto
- Confirma que los redirects estén configurados

### Imágenes no cargan
- Las URLs de Google están hardcodeadas, deberían funcionar
- Si usas imágenes locales, asegúrate de que estén en `public/`

---

## ✅ Checklist Pre-Despliegue

- [ ] `npm run build` funciona sin errores
- [ ] Todas las imágenes cargan correctamente
- [ ] Formulario de reserva funciona (si configuraste EmailJS)
- [ ] Navegación entre páginas funciona
- [ ] Filtros de galería funcionan
- [ ] Lightbox de imágenes funciona
- [ ] Botón de WhatsApp tiene número real
- [ ] Meta tags SEO están completos
- [ ] Favicon está configurado

---

## 🎉 ¡Listo!

Tu sitio estará disponible en:
- **Netlify**: `https://tu-sitio.netlify.app`
- **Dominio propio**: `https://tu-dominio.com` (si configuraste uno)

### Próximos Pasos:
1. Configura EmailJS con credenciales reales
2. Reemplaza el número de WhatsApp
3. Agrega Google Analytics
4. Optimiza imágenes (WebP)
5. Configura dominio personalizado

---

**¿Necesitas ayuda?** Revisa la [documentación de Netlify](https://docs.netlify.com/)
