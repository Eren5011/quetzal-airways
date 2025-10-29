# 📦 Pasos para Subir a GitHub

## Paso 1: Crear repositorio en GitHub

1. Ve a https://github.com
2. Inicia sesión o crea una cuenta
3. Haz clic en el botón "+" (arriba a la derecha)
4. Selecciona "New repository"
5. Nombre: `quetzal-airways`
6. Deja **público** o privado (tú decides)
7. **NO** marques "Initialize with README"
8. Haz clic en "Create repository"

## Paso 2: Ejecutar estos comandos en tu terminal

Copia y pega estos comandos uno por uno:

```bash
# Ir al directorio del proyecto
cd "/Users/jaimedorantes/Desktop/Quetzal Airways Web Site"

# Inicializar git
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit - Quetzal Airways web app"

# Renombrar la rama a main
git branch -M main

# Agregar el repositorio remoto (REEMPLAZA TU_USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/quetzal-airways.git

# Subir a GitHub
git push -u origin main
```

## ⚠️ Importante

Cuando hagas `git push`, GitHub te pedirá tu **usuario y contraseña** (o token).

Si usas autenticación de dos factores, necesitarás crear un **Personal Access Token**:

1. GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Marca "repo" (todos los permisos de repositorio)
4. Copia el token y úsalo como contraseña

## ✅ Verificar

Ve a https://github.com/TU_USUARIO/quetzal-airways
¡Deberías ver todos tus archivos allí!

## 🔄 Para hacer cambios después

Cada vez que modifiques algo:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

