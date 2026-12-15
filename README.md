# DRM_BICI — Dos Ruedas BICI

Aplicación Oracle APEX para apoyar la gestión comercial y operativa de Dos Ruedas BICI: productos, ventas, inventarios por sede, órdenes, pagos y seguimiento administrativo. Este repositorio contiene la definición declarativa de la aplicación en **APEXLang**, junto con sus componentes compartidos y recursos estáticos.

La versión declarada es **Release 0.9**. La página de inicio muestra un aviso de sistema en etapa de pruebas; la disponibilidad y el estado real de cada función deben confirmarse en el entorno de despliegue.

## Alcance funcional

| Área | Funcionalidad declarada | Páginas de referencia |
| --- | --- | --- |
| Catálogos y administración | Productos, categorías, marcas, clientes, sedes, empresas, roles, usuarios, formas de pago y parámetros. Incluye actualización general de precios para distintos tipos de cliente. | [Productos](pages/p00200-gestion-de-productos.apx), [clientes](pages/p00027-clientes.apx), [precios](pages/p00210-actualización-general-precios.apx) |
| Ventas y cesta | Búsqueda y selección de productos, consulta de disponibilidad y precios, preparación de artículos, descuentos según reglas existentes y procesamiento de la orden desde una cesta. | [Ventas](pages/p00040-ventas.apx), [venta de producto](pages/p00056-venta-producto-3.apx), [cesta](pages/p00042-orden-de-venta.apx) |
| Inventarios | Consulta de existencias por sede, carga y distribución de inventario, mantenimiento, solicitudes de productos, monitor y auditoría. También existen acciones para solicitudes, envíos y recepciones de traslados. | [Carga de inventarios](pages/p00033-carga-inventarios.apx), [producto en sedes](pages/p00034-producto-en-sedes.apx), [monitor](pages/p08112-monitor-inventarios.apx), [traslados](pages/p00061-accion-traslado.apx) |
| Motocicletas | Mantenimiento de unidades y datos asociados, preórdenes, cesta y consulta de órdenes de venta de motos. | [Unidades](pages/p00181-unidades-motos.apx), [preorden](pages/p00763-pre-orden-mm-motos.apx), [cesta](pages/p00765-cesta-orden-de-venta-mm.apx), [órdenes](pages/p00822-ordenes-venta-de-motos.apx) |
| Órdenes y devoluciones | Consulta de órdenes y sus productos, vistas fiscales, cierre de órdenes y procesos de devolución o anulación con nota de crédito. | [Órdenes](pages/p00812-ordenes-de-venta.apx), [órdenes fiscales](pages/p00813-ordenes-de-venta-fiscales.apx), [devolución](pages/p00050-devolución.apx) |
| CASHEA y bancos | La cesta contempla ventas CASHEA; hay pantallas para consultar y conciliar órdenes, pagar saldos seleccionados y registrar movimientos de cuentas bancarias. | [Conciliación CASHEA](pages/p00815-conciliación-pago-órdenes-cashea.apx), [pago de saldos](pages/p00961-pagar-saldos-ordenes-cashea.apx), [movimientos bancarios](pages/p00916-movimientos-cuentas-bancos.apx) |
| Indicadores e informes | Tablero con ventas diarias y por sede, productos destacados, comparación VES/USD y distribución por medios de pago; además de reportes de productos y órdenes. | [Dashboard](pages/p00800-administración-dashboard.apx), [productos vendidos](pages/p00880-productos-vendidos.apx), [resumen diario](pages/p00890-ordenes-de-venta-resumen-dia.apx) |
| Comunicación | Libro de notas y comentarios; notificaciones con lectura, respuesta y archivo; y componentes de notificaciones push. | [Libro de notas](pages/p00070-libro-notas.apx), [notificaciones](pages/p00100-notificaciones.apx), [detalle](pages/p00101-detalle-de-notificación.apx), [push](pages/p12000-enviar-notificacion-push.apx) |

Las pantallas disponibles y sus acciones dependen de la configuración, del usuario y de los permisos efectivos del entorno. La presencia de una página en la exportación no garantiza que esté habilitada para todos los usuarios ni que todas sus integraciones estén operativas.

### Flujo comercial orientativo

1. El usuario inicia sesión y accede a las opciones disponibles para su perfil. La aplicación obtiene información de sede y tasas desde los objetos y parámetros de la base de datos.
2. En **Ventas**, busca un producto, consulta su disponibilidad y lo prepara para agregarlo a la orden. También puede registrar solicitudes de productos.
3. En la **cesta**, revisa los artículos e importes e introduce los medios de pago correspondientes. La interfaz contempla importes en bolívares y dólares, así como opciones CASHEA.
4. Procesada la orden, las páginas administrativas permiten consultar órdenes y sus detalles; existen flujos específicos para órdenes fiscales, devoluciones, conciliación y reportes.

Las reglas de precios, descuentos, disponibilidad, transacciones y permisos dependen en parte de paquetes y datos de Oracle Database que no están íntegramente incluidos aquí. Este resumen no sustituye la validación del proceso de negocio en un entorno de desarrollo.

## Acceso, comunicación y experiencia de usuario

- **Autenticación:** esquema personalizado que delega en `DRM_QUSUARIO.PASS_AUTHENTICATION`. La aplicación ofrece cambio de contraseña y una redirección condicional desde el inicio cuando corresponde.
- **Autorización:** existen esquemas compartidos basados en roles de `DRM_TUSUARIO`, utilizados en distintas páginas, componentes y entradas de menú. Los permisos efectivos deben revisarse en el servidor, no deducirse solo de los nombres de roles o de menús visibles.
- **Interfaz:** Universal Theme, página global 0 y página de inicio 1. La configuración principal usa español venezolano (`es-ve`) y formato de fecha `DD/MM/RRRR`.
- **PWA y notificaciones:** la aplicación está configurada como instalable y con notificaciones push habilitadas; su funcionamiento requiere la configuración y las credenciales correspondientes en el entorno.
- **Comentarios y seguimiento:** incluye feedback, libro de notas, notificaciones y páginas de actividad y registros APEX.

## Estructura del repositorio

```text
application.apx          Configuración general de la aplicación
page-groups.apx          Grupos de páginas
pages/                   Páginas y componentes declarativos APEXLang
shared-components/       Listas, LOV, seguridad, procesos, plugins, tema y recursos
workspace-components/    Servicios y referencias a credenciales del workspace
supporting-objects/      Configuración de objetos auxiliares
deployments/             Perfil de despliegue
.apex/apexlang.json      Metadatos de herramientas APEXLang
AGENTS.md                Contexto de desarrollo para asistentes de IA
```

La exportación contiene 131 archivos de página, incluida la página global. Los archivos `.apx` son la fuente versionada de los componentes APEX; pueden contener SQL, PL/SQL, JavaScript, HTML y CSS embebidos.

## Dependencias y despliegue

El repositorio **no es una instalación autónoma**: no contiene el DDL completo ni el código fuente de todos los objetos de base de datos utilizados. La aplicación hace referencia, entre otros, a tablas y vistas `DRM_*` y a paquetes como `DRM_QSYSAPP`, `DRM_QUSUARIO`, `DRM_QPRODUCTO`, `DRM_QNOTIF`, `DRM_QCASHEA` y `MANAGE_ORDERS`.

Para preparar un entorno de desarrollo:

1. Dispón de una instancia Oracle APEX y herramientas APEXLang compatibles, un workspace y un esquema Oracle con los objetos, permisos, datos y paquetes requeridos. El metadato `mmdVersion` del proyecto identifica la familia de herramientas **26.1**; verifica la compatibilidad con el entorno de destino.
2. Coordina la provisión de los objetos de negocio y parámetros de empresa con el responsable de la base de datos. El contenido de [supporting-objects](supporting-objects/) no sustituye el esquema completo.
3. Configura en el workspace las credenciales y servicios necesarios para las funciones que se vayan a utilizar, sin incorporar secretos al repositorio.
4. Revisa el [perfil de despliegue](deployments/default.json), los identificadores y las opciones propias del entorno. Importa o despliega mediante las herramientas APEXLang compatibles y el procedimiento aprobado para el workspace.
5. Comprueba compilación, autenticación, permisos y flujos funcionales con datos de prueba. Verifica los trabajos programados antes de habilitarlos. No ejecutes pruebas destructivas en producción.

No se incluye una suite de pruebas automatizadas ni un script general de compilación. Para cambios en componentes APEX o SQL/PLSQL, revisa el diff y ejecuta `git diff --check`; además, valida la importación, compilación y escenarios afectados en un workspace de desarrollo con los objetos necesarios.

### Consideraciones antes de producción

- El perfil de despliegue versionado tiene la depuración habilitada. Confirma su desactivación para producción mediante el proceso del entorno.
- El esquema compartido `administration-rights` está definido actualmente con `return true`; su nombre por sí solo **no** garantiza una comprobación de administrador. Revisa ese esquema y las demás capas de acceso antes de publicar la aplicación.
- Existe una [automatización mensual](shared-components/automations/drm-limpieza-notificaciones-mensual.apx) programada para eliminar notificaciones creadas durante el mes calendario anterior. Confirma su activación, horario y política de retención con el responsable del entorno.
- Revisa protección de sesión, autorizaciones, configuración de credenciales e integraciones y tratamiento de errores antes de exponer la aplicación.

## Inteligencia artificial generativa

La aplicación referencia el servicio `@DOSRM`, configurado como OCI Generative AI en los componentes del workspace. La configuración del servicio no demuestra por sí sola que exista una función de IA generativa en uso: no se identificaron invocaciones explícitas en las definiciones APEXLang revisadas.

Las credenciales se administran en el workspace. Cualquier funcionalidad nueva debe verificar permisos y privacidad, enviar únicamente los datos autorizados y tratar la respuesta del modelo como contenido no confiable.

## Desarrollo y contribuciones

Antes de modificar una página, revisa sus elementos, validaciones, procesos, condiciones, ramas y componentes compartidos relacionados. Conserva los identificadores y convenciones existentes, utiliza controles de autorización en servidor y valida los cambios de negocio con los responsables correspondientes. Las instrucciones detalladas para asistentes están en [AGENTS.md](AGENTS.md).

La ficha [Unificación de Productos para diferentes Marcas](shared-components/static-files/documentacion/RQ-20260922-01/FichaRequerimiento.md) documenta un requerimiento aprobado; debe tratarse como especificación de una necesidad, no como prueba de que todos sus criterios estén implementados.
