# El Concealment se muestra solo en la primera visita y producción no tiene "Repetir revelación"

Los dos Drafts mostraban el Concealment en cada carga, y `draft_v2` sumaba un botón "Repetir revelación". En el Portfolio final el Concealment se reproduce solo en la Primera visita, para no cobrarle la animación a quien vuelve a abrir el link (por ejemplo, un reclutador que revisa el sitio dos veces). El botón "Repetir revelación" es una herramienta de desarrollo y **no debe existir en la versión de producción**. Para que nadie tenga que acordarse de borrarlo, se decide por entorno: el botón aparece al correr local y en los previews de Vercel, y no existe en el build de producción. Un test lo hace cumplir. Para probar sin limpiar el navegador, `?intro=1` fuerza la Revelación y `?revealed=1` la saltea.

## Considered Options

- En cada visita (como los dos Drafts): la firma siempre presente, pero cansa al que vuelve.
- Nunca automático, solo con un botón: se pierde el impacto de entrada.
