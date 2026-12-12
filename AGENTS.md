# Contexto para asistentes de IA: DRM_BICI

## Propósito y alcance

Este repositorio contiene la exportación declarativa en APEXLang de la aplicación Oracle APEX **DRM_BICI / Dos Ruedas BICI**. Trata los archivos `.apx` como la fuente de verdad versionada de los componentes APEX. No asumas que es un proyecto web convencional ni introduzcas herramientas, frameworks o dependencias ajenas a APEX.

Antes de cambiar un componente, inspecciona el archivo afectado, los componentes compartidos que referencia y el flujo de página completo (elementos, validaciones, procesos, condiciones y ramas). Haz cambios puntuales y conserva el comportamiento existente fuera del alcance solicitado.

## Mapa del proyecto

- `application.apx`: configuración de aplicación; autenticación, tema, globalización, servicio de IA y navegación.
- `pages/`: 131 páginas organizadas por ID, con nombres de archivo como `p00040-ventas.apx`.
- `shared-components/`: autenticación, autorizaciones, listas, LOV, elementos y procesos de aplicación, automatizaciones, tema, plugins y archivos estáticos.
- `workspace-components/`: credenciales y servicios de workspace, incluido el servicio generativo referenciado por la aplicación.
- `supporting-objects/`: configuración de objetos auxiliares y script de desinstalación.
- `deployments/default.json`: perfil de despliegue.
- `.apex/apexlang.json`: metadatos de versión de las herramientas APEXLang usadas por el proyecto.

Áreas funcionales identificables por sus páginas:

- Catálogo, categorías, marcas, clientes, sedes, empresas, roles y usuarios: páginas 2–35.
- Ventas, cesta, devoluciones y traslados: páginas 40–61.
- Libro de notas, comentarios y notificaciones: páginas 70–103 y 11040.
- Productos y motocicletas: páginas 181, 200–210 y 722–765.
- Inventario, depósitos, auditorías y monitor: páginas 17–34, 602–603, 8110–8112 y 10060–10063.
- Órdenes, reportes, operaciones administrativas, bancos y pagos CASHEA: páginas 511–999 y páginas operativas 800–962.
- Administración y preferencias APEX: páginas 9999–20090.

Los rangos se solapan porque la numeración identifica páginas, no módulos exclusivos. Confirma siempre el ID y el nombre del archivo antes de modificar o enlazar una página.

## Hechos del proyecto que debes preservar

- La aplicación usa Universal Theme, tiene página global 0 y página de inicio 1, y está configurada en español venezolano (`es-ve`), con máscaras de fecha `DD/MM/RRRR`.
- La autenticación principal es `drm-custom-authentication`, que delega en `DRM_QUSUARIO.PASS_AUTHENTICATION`. El manejo de errores de aplicación delega en `DRM_QSYSAPP.handle_apex_error`.
- Las autorizaciones compartidas consultan el rol del usuario en `DRM_TUSUARIO`; reutiliza los esquemas existentes y confirma su semántica antes de cambiar permisos.
- La lógica de negocio depende de objetos Oracle `DRM_*` (tablas, vistas y paquetes como `DRM_QSYSAPP` y `DRM_QUSUARIO`). Este repositorio no incluye el DDL completo ni el código fuente de esos objetos: no inventes su estructura ni dupliques sus reglas de negocio en la capa APEX.
- `application.apx` referencia el servicio generativo `@DOSRM`, definido como servicio OCI Generative AI en `workspace-components/generative-ai-services/DOSRM.apx`. La configuración del servicio no implica que ya existan invocaciones desde páginas o procesos; comprueba el código antes de afirmar que una función de IA está implementada.
- Las credenciales y los identificadores de infraestructura pertenecen a la configuración del workspace. No copies secretos, OCID, tokens ni valores de credenciales a código, documentación, prompts, registros o respuestas.
- `deployments/default.json` tiene `debugging: true`. No cambies el perfil sin necesidad; antes de promover a producción, confirma con el responsable del despliegue que la depuración está desactivada según el proceso del entorno.

## Convenciones APEXLang

- Conserva la estructura declarativa existente (`page <id> (...)`, bloques de componentes y propiedades indentadas). No conviertas `.apx` a JSON, YAML o SQL ni inventes propiedades APEXLang.
- Sigue el estilo del archivo y componente análogo más cercano. Los bloques de código embebido usan cercas de Markdown con etiquetas de lenguaje, como SQL, PL/SQL, JavaScript de navegador, HTML y CSS; conserva el tipo de bloque correcto.
- Mantén referencias existentes a componentes mediante `@...`, plantillas de tema mediante `@/...`, archivos estáticos mediante `#APP_FILES#` y opciones APEX mediante sus tokens, por ejemplo `#DEFAULT#`. No sustituyas referencias compartidas por copias locales sin una razón funcional.
- Conserva los IDs de página, nombres de elementos y referencias de sesión (`P<n>_...`, elementos globales) salvo que el cambio requiera explícitamente renombrarlos y se actualicen todos sus usos.
- Los nombres y textos del proyecto mezclan español, acentos e identificadores heredados. Mantén la convención local en cada archivo; no hagas una normalización masiva ni renombres archivos o componentes como parte de un cambio funcional.
- Reutiliza autenticaciones, esquemas de autorización, LOV, listas, elementos globales y procesos existentes cuando corresponda. Si cambia un contrato compartido, identifica y actualiza sus consumidores.
- Para CSS, JavaScript o imágenes, revisa los archivos declarados en `shared-components/static-files.apx` y las referencias en `application.apx`/páginas. Mantén sincronizados los archivos fuente y minificados existentes cuando ambos sean parte del recurso modificado; no edites artefactos generados sin necesidad.

## Seguridad, datos y uso de IA

- Aplica autorización en el servidor a páginas, procesos y operaciones sensibles. Ocultar un botón, entrada de menú o región no autoriza la operación. No amplíes permisos por rol ni cambies la evaluación/caché de un esquema sin verificar sus efectos.
- Mantén la protección de estado de sesión y los requisitos de checksum existentes. No rebajes una protección ni cambies un elemento a estado irrestricto sin justificarlo y evaluar el riesgo.
- Usa variables enlazadas (`:P<n>_...`, `:APP_USER`, etc.) para valores SQL; no concatenes entradas de usuario en SQL dinámico. Valida en servidor los datos y las transiciones de estado, especialmente en ventas, inventario, pagos y cambios de rol.
- Respeta las reglas transaccionales y de autorización de los paquetes `DRM_*` existentes. No reemplaces una operación de negocio basada en paquete por DML directo sin comprobar el contrato y sus efectos colaterales.
- Codifica las salidas dinámicas según su contexto HTML/JavaScript. Mantén el escape de caracteres habilitado salvo necesidad concreta y revisada; no confíes en la validación del navegador como defensa.
- No expongas al usuario errores internos, SQL, credenciales ni datos personales. Registra el detalle técnico por los mecanismos aprobados del proyecto/entorno y presenta mensajes apropiados.
- Para una nueva función generativa, usa la integración APEX configurada y sus credenciales administradas; no implementes llamadas directas al proveedor con secretos en el código. Envía solo los datos mínimos autorizados, trata la salida del modelo como contenido no confiable y valídala antes de mostrarla o usarla. Nunca ejecutes SQL/PLSQL generado por el modelo ni uses IA para saltar controles de autorización o confirmación.

## Validación y entrega

- No hay en el repositorio una suite de pruebas, manifiesto de paquetes ni script de compilación general. No supongas comandos `npm`, `pytest` u otros.
- Tras editar, revisa el diff completo y ejecuta `git diff --check`. Comprueba sintaxis APEXLang con la herramienta compatible disponible en el entorno si existe; no declares el cambio validado por APEX si solo se revisó el texto.
- Para cambios de SQL/PLSQL o de componentes APEX, valida la importación/compilación y el flujo afectado en un workspace APEX de desarrollo con los objetos de base de datos requeridos. Comprueba permisos y escenarios de error además del caso exitoso. Nunca pruebes operaciones destructivas en producción.
- Informa qué cambió y qué validaciones se pudieron ejecutar; declara claramente las que no fueron posibles por falta de workspace, esquema o herramienta.
