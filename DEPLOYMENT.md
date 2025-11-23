# 🚀 Guía de Despliegue

## Desplegar la Aplicación

### 1. Compilar para Producción
```bash
ng build --configuration production
```

Esto creará la carpeta `dist/ortography/` con los archivos optimizados.

### 2. Opciones de Despliegue

#### Opción A: GitHub Pages
```bash
npm install -g angular-cli-ghpages
ng build --configuration production --base-href="/ortography/"
ngh
```

#### Opción B: Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

#### Opción B: Netlify
```bash
npm install -g netlify-cli
ng build --configuration production
netlify deploy --prod --dir=dist/ortography
```

#### Opción D: Vercel
```bash
npm install -g vercel
vercel --prod
```

#### Opción E: Servidor Tradicional (Apache/Nginx)
```bash
ng build --configuration production
# Copiar contenido de dist/ortography/ a tu servidor web
```

### 3. Configurar Servidor (Apache)
En `.htaccess`:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### 4. Configurar Servidor (Nginx)
En `nginx.conf`:
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Verificar Despliegue
```bash
# Instalar http-server para pruebas locales
npm install -g http-server

# Servir archivos de producción
cd dist/ortography
http-server
```

Luego accede a `http://localhost:8080/`

## Variables de Entorno

Si necesitas diferentes configuraciones:

1. Edita `src/environments/environment.ts` (desarrollo)
2. Edita `src/environments/environment.prod.ts` (producción)

Uso en componentes:
```typescript
import { environment } from '@env/environment';

if (environment.production) {
  // Configuración de producción
}
```

## Performance

### Optimizaciones Incluidas
- ✅ Lazy loading de módulos
- ✅ Tree shaking automático
- ✅ Minificación de código
- ✅ Compresión gzip

### Monitorear Tamaño
```bash
ng build --stats-json
npm install -g webpack-bundle-analyzer
webpack-bundle-analyzer dist/ortography/stats.json
```

## Seguridad

### Headers Recomendados
```
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

### CSP Header
```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'
```

## Monitoreo

### Agregar Analytics
En `app.component.ts`:
```typescript
import { ActivationEnd, Router } from '@angular/router';

this.router.events.pipe(
  filter(event => event instanceof ActivationEnd),
).subscribe(event => {
  // Registrar evento de navegación
  console.log('User navigated to:', event);
});
```

## Rollback
```bash
# Restaurar versión anterior
git revert HEAD
ng build --configuration production
# Desplegar nuevamente
```

---

¡Tu aplicación está lista para producción! 🎉
