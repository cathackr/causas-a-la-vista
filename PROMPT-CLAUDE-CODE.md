# Prompt para Claude Code

Abrí Claude Code dentro de esta carpeta (la que tiene `index.html`, `data.js` y `README.md`) y pegá este texto:

---

Esta carpeta es una app web estática y de código abierto llamada "Causas a la vista", una PWA. Quiero publicarla gratis en GitHub Pages. Hacé lo siguiente, en orden, y pedime confirmación antes de crear nada en mi cuenta:

1. Revisá que la carpeta tenga `index.html`, `data.js`, `manifest.webmanifest`, `sw.js`, `icons/`, `README.md` y `LICENSE`. No cambies el diseño ni los datos.
2. Inicializá un repositorio git, con la rama `main`, y hacé un primer commit con todos los archivos.
3. Con `gh` (GitHub CLI), creá un repositorio **público** en mi cuenta llamado `causas-a-la-vista` y subí la rama `main`. Si `gh` no tiene sesión iniciada, guiame para correr `gh auth login`.
4. Activá GitHub Pages desde la rama `main`, carpeta raíz: `gh api -X POST repos/{usuario}/causas-a-la-vista/pages -f "source[branch]=main" -f "source[path]=/"`.
5. En `data.js`, completá `REPO_URL` con la dirección del repositorio, cambiá `VERSION` en `sw.js` por la fecha de hoy, y hacé commit y push.
6. Esperá a que Pages termine de publicar (`gh api repos/{usuario}/causas-a-la-vista/pages`) y abrí la dirección final para comprobar que la app carga, que el ícono aparece y que se puede instalar.
7. Al final, dame la dirección pública de la app y la del repositorio, y explicame en dos líneas cómo instalarla en Android y en iPhone.

Reglas: no agregues dependencias, frameworks ni pasos de compilación; la app tiene que seguir siendo archivos estáticos. No publiques datos personales de magistrados (solo cargo, tribunal y sede), ni nada que no esté ya en `data.js`.
