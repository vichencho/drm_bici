# **FICHA DE REQUERIMIENTO DE SOFTWARE**

# **1\. Identificación y Control**


    ID del Requerimiento        : RQ-20260922-01
    Título                      : Unificación de Productos para diferentes Marcas
    Fecha de Creación           : 2026-09-22
    Autor / Analista            : Vicente León (vichencho@gmail.com)
    Solicitante / Stakeholder   : Gerencia
    Estado                      : Aprobado
    Prioridad                   : Alta

# **2\. ANTECEDENTES Y CONTEXTO**

    ## **2.1 Problema o Necesidad**

        * Se han detectado errores y dificultad en el proceso de venta al momento de la búsqueda de productos debido la duplicidad por diferentes marcas, 
          lo que también dificulta la edición de propductos en el proceso de venta al momento de la búsqueda de productos por la duplicidad por diferentes 
          marcas. También se pierde control sobre los precios según marcas una vez en la ventana de pre-orden.

    ## **2.2 Objetivo**

        * Unificar los nombres de productos a efectos de búsqueda en venta y edición, de tal manera que se agreguen sólo las nuevas marcas con sus respectivos 
          precios y existencias, ésto partiendo del mismo registro de producto.

# **3\. HISTORIA DE USUARIO**

    * Como vendedor de DRM  
      Quiero ver los precios y existencias del producto en sus diferentes marcas  
      Para ofrecer toda la gama al cliente y seleccionar el correspondiente.
    * Como Gerente/SubGerente de DRM  
      Quiero poder editar los precios y existencias del producto en sus diferentes marcas  
      Para tener mejor control y facilñitar la interfaz de edición.

# **4\. ANÁLISIS DE FACTIBILIDAD**

    | Tipo de Factibilidad | Evaluación / Dictamen | Comentarios y Observaciones |
    | :------------------- | :-------------------- | :-------------------------- |
    | Técnica              | Factible              | La arquitectura relacional de la baqse de datos soporta el rediseño parcial para soportar el cambio de funcionaldad. |
    | Operativa            | Factible con Riesgo   | Requiere una campaña de estandarización al personal encargado de edición en la denominación de nombres de productos. |
    | Económica / Recursos | Factible              | Estimado en 2 sprints de desarrollo (1 equipo Backend, 1 Frontend/Mobile, 1 QA). No requiere licencias de terceros al ser un protocolo abierto. |

# **5\. CRITERIOS DE ACEPTACIÓN**

    1. Se puedan manejar una sola instancia de producto con sus diferentes marcas en la edición.  
    2. Se puedan manejar una sola instancia de producto con sus diferentes marcas en la venta.  
    3. Se pueda recolectar información para análisis y estádisticas en función de mas marcas.

# **6\. DEPENDENCIAS Y RESTRICCIONES**

    * **Dependencias:**  
        * Rediseño de parte del modelo de datos.  
        * Reingeniería UX/UI de algunas ventanas.  
        * Reingeniería de procesos y vistas donde intervienen productos e inventarios.  
    * **Restricciones:**  
        * Detención del sistema en producción durante la migración.  

# **7\. INTERFACES Y DISEÑO (UX / UI)**

    * **Módulos Involucrados:**  
      .  
    * **Mockups:**  
      .

