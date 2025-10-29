# Comandos Rápidos para Quetzal Airways

## 📋 Navegación

```bash
# Ir al directorio del proyecto
cd "/Users/jaimedorantes/Desktop/Quetzal Airways Web Site"

# Ver qué archivos hay
ls

# Ver archivos ocultos
ls -la
```

## 🚀 Para iniciar el servidor

```bash
# Iniciar el servidor
npm start

# Para detener el servidor (presiona Ctrl + C)
```

## 📦 Para subir a GitHub

```bash
# Inicializar git (si aún no lo hiciste)
git init

# Ver el estado de los archivos
git status

# Agregar todos los archivos
git add .

# Hacer commit (guardar cambios)
git commit -m "Mi primera versión"

# Agregar el repositorio remoto (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/quetzal-airways.git

# Subir a GitHub
git push -u origin main
```

## 🌐 Para desplegar en Heroku

```bash
# Instalar Heroku CLI primero desde: https://devcenter.heroku.com/articles/heroku-cli

# Login en Heroku
heroku login

# Crear app en Heroku
heroku create quetzal-airways-mx

# Subir a Heroku
git push heroku main
```

## 🔍 Ver logs del servidor

```bash
# Ver los logs en tiempo real
npm start

# Para ver logs de Heroku
heroku logs --tail
```

## ⚠️ Comandos útiles

```bash
# Ver qué puerto está usando el servidor
lsof -i :3000

# Detener todos los procesos de Node
pkill node

# Ver si el servidor está corriendo
curl http://localhost:3000
```

