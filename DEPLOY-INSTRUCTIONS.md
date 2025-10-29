# Instrucciones para Desplegar Quetzal Airways

## Opción 1: Deploy a Heroku (Recomendado)

### Paso 1: Instalar Heroku CLI
Descarga desde: https://devcenter.heroku.com/articles/heroku-cli

### Paso 2: Subir a GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/quetzal-airways.git
git push -u origin main
```

### Paso 3: Deploy a Heroku
```bash
heroku login
heroku create quetzal-airways-mx
git push heroku main
```

Tu aplicación estará disponible en: **https://quetzal-airways-mx.herokuapp.com**

---

## Opción 2: Deploy a Railway

Railway es más fácil y gratuito:

1. Ve a https://railway.app
2. Regístrate con GitHub
3. Crea un nuevo proyecto
4. Selecciona "Deploy from GitHub repo"
5. Conecta tu repositorio
6. Deploy automático

---

## Opción 3: Deploy a Render

Render también es simple:

1. Ve a https://render.com
2. Conecta tu cuenta de GitHub
3. Crea un nuevo Web Service
4. Conecta tu repositorio
5. Deploy automático

---

## Notas Importantes:

- SQLite funciona en Heroku, pero los datos se borran al reiniciar
- Para producción, usa PostgreSQL (Heroku Postgres)
- Necesitas un dominio personalizado para `quetzal-airways.mx`

