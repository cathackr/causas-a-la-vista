# Causas a la vista

Una app gratuita y de código abierto para seguir las condenas por corrupción a funcionarios argentinos. Cada causa tiene su ficha, con los condenados de un lado y los magistrados del otro. Muestra las fechas, el estado de firmeza, los montos actualizados, el acceso a la fuente oficial, la comparación con las penas de otros países y un voto de opinión.

Es una página web que se instala como app en cualquier celular (una PWA). No pasa por Google Play ni por el App Store, no necesita servidor propio y abre sin conexión una vez instalada.

## Cómo instalarla en el celular

- **Android (Chrome):** abrí la dirección de la app y tocá ⋮ → **Instalar app** (o **Agregar a la pantalla principal**).
- **iPhone (Safari):** abrí la dirección, tocá el botón **Compartir** → **Agregar a inicio**.

## Cómo publicarla gratis en GitHub Pages (sin programar)

1. Creá una cuenta en [github.com](https://github.com) si no tenés una.
2. Creá un repositorio **público** llamado `causas-a-la-vista`: botón **New** → nombre → **Public** → **Create repository**.
3. En el repositorio tocá **Add file → Upload files** y arrastrá **todo el contenido de esta carpeta**, incluida la carpeta `icons`. Tocá **Commit changes**.
4. Andá a **Settings → Pages**. En **Source** elegí **Deploy from a branch**, en **Branch** elegí `main` y la carpeta `/ (root)`, y tocá **Save**.
5. Uno o dos minutos después, la app queda en `https://TU-USUARIO.github.io/causas-a-la-vista/`. Esa es la dirección para compartir.
6. Opcional: en `data.js`, completá `REPO_URL` con la dirección del repositorio. Así aparece en la app el enlace para reportar datos incorrectos.

## Cómo actualizar los datos

Todo está en `data.js`:

- `CAUSAS`: las causas, los condenados y los magistrados. Cada magistrado lleva `v` (`"cij"` si la fuente es oficial, `"prensa"` o `"verificar"`) y `src`, el enlace a la fuente.
- `MONTOS`: el dinero de cada causa.
- `PARAM`: el dólar oficial, el índice de precios de EE.UU., la canasta básica y la jubilación mínima que usa la app para actualizar los montos. Hay que actualizarlos a mano, por ejemplo una vez por mes.

Después de cambiar los datos, cambiá también `VERSION` en `sw.js` (por ejemplo, poné la fecha nueva). Así los celulares que ya tienen la app instalada bajan la versión nueva.

## Reglas del contenido

Estas reglas protegen a la app de demandas y de que la bajen:

- De los jueces y fiscales se publica **solo información institucional**: el cargo, el tribunal o la fiscalía y su sede. **Nunca** domicilios particulares, teléfonos ni datos de familiares.
- Los antecedentes de un magistrado se cargan **solo con una resolución documentada y su fuente**, como una sanción del Consejo de la Magistratura. No se publican acusaciones de usuarios.
- Cada dato que no es oficial lleva su rótulo. Los montos actualizados y las penas estimadas para otros países son estimaciones, y la app lo dice.
- El voto es una **opinión ciudadana, no vinculante**. A un juez solo lo remueven el Consejo de la Magistratura y el Jurado de Enjuiciamiento, o el juicio político en el caso de la Corte Suprema.
- Las fotos tienen que ser retratos institucionales con permiso de uso. Por ahora la app muestra iniciales.

## El voto

En esta versión, cada voto queda guardado **en el celular de quien vota**: un voto por causa, sin poder cambiarlo. Todavía no hay un conteo público, porque para eso hace falta un servidor que impida votos repetidos. La opción gratuita más simple es Supabase, con inicio de sesión anónimo y una tabla de votos que no permite cambiar un voto ya emitido. Está pensado como el próximo paso.

## Archivos

| Archivo | Qué es |
| --- | --- |
| `index.html` | La app completa: diseño y funcionamiento |
| `data.js` | La base de datos inicial (causas, magistrados, montos, parámetros) |
| `manifest.webmanifest` | Nombre, colores e íconos para instalarla como app |
| `sw.js` | Guarda la app en el celular para abrirla sin conexión |
| `icons/` | Íconos de la app |

## Licencia

- Código: [MIT](LICENSE). Cualquiera puede usarlo, copiarlo y mejorarlo.
- Datos (`data.js`): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Se pueden reutilizar citando la fuente. Cada dato conserva el enlace a su fuente original.
