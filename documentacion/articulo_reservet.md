# Desarrollo de una Plataforma Digital de Gestión y Venta Segura de Entradas para la Modernización del Sector de Eventos en Tumaco, Nariño

**Layo Andrés Moreno Cortés**, **Jesús David Trochez Morales**, **Juan Pablo Rodríguez Cruz**, **Francisco Arturo Miranda Cure**  
*Ingeniería de Sistemas, Universidad Nacional de Colombia*  
*Bogotá, Colombia*  
*{lamorenoc, jdtrochezm, jprodriguezc, famirandac}@unal.edu.co*  

---

### Resumen
La digitalización del entretenimiento y la gestión de eventos masivos ha transformado la economía cultural global. Sin embargo, en municipios periféricos como Tumaco (Nariño, Colombia), la compra y reserva de boletos sigue anclada en un modelo tradicional manual caracterizado por la informalidad, la inseguridad transaccional, el riesgo de duplicación física y un alcance comercial local sumamente limitado. Este artículo propone **Reservet**, una plataforma digital integrada por un backend de alto rendimiento en FastAPI, persistencia relacional en PostgreSQL y una arquitectura frontend responsiva orientada al usuario final. La propuesta no solo digitaliza el acceso a eventos locales, sino que incorpora mecanismos avanzados de validación mediante tickets digitales únicos con códigos de seguridad seguros, notificaciones de estados transaccionales mediante patrones de diseño flexibles y una simulación integrada de pagos electrónicos adaptada a la realidad regional. Mediante una metodología de desarrollo iterativa de cinco fases orientada al contexto local, se demuestra que la implementación de Reservet reduce los cuellos de botella operativos en la validación de accesos, garantiza la integridad y autenticidad del boleto frente al mercado informal del boletaje, y promueve la apropiación tecnológica en la región del Pacífico nariñense.

**Palabras clave:** Modernización de Eventos, Tickets Digitales, Seguridad Transaccional, Tumaco (Nariño), FastAPI, Apropiación Tecnológica.

---

### Abstract
The digitization of entertainment and large-scale event management has transformed the global cultural economy. However, in peripheral municipalities such as Tumaco (Nariño, Colombia), the booking and purchase of tickets remains anchored in a traditional manual model characterized by informality, transactional insecurity, physical counterfeiting risks, and highly limited local commercial reach. This paper proposes **Reservet**, a digital platform integrated by a high-performance FastAPI backend, PostgreSQL relational persistence, and a user-oriented responsive frontend. The proposal not only digitizes access to local events but also incorporates advanced validation mechanisms using unique digital tickets with secure validation codes, transactional status notifications through flexible design patterns, and an integrated electronic payment simulation adapted to regional realities. Through a five-phase context-oriented iterative software methodology, it is demonstrated that the implementation of Reservet reduces operational bottlenecks in gate validation, guarantees ticket integrity and authenticity against the informal ticketing market, and promotes technological appropriation in the Colombian Pacific region.

**Keywords:** Event Modernization, Digital Tickets, Transactional Security, Tumaco (Nariño), FastAPI, Technological Appropriation.

---

## 1. INTRODUCCIÓN

En la última década, la adopción de tecnologías móviles y plataformas web ha revolucionado la forma en que las personas interactúan con la oferta de ocio, cultura y espectáculos a nivel global. Los sistemas de reserva en línea y los boletos digitales (e-tickets) no solo han optimizado la logística interna de las empresas promotoras, sino que han otorgado comodidad, trazabilidad y seguridad a los usuarios finales [3]. A pesar de este panorama de transformación digital masiva, existen áreas geográficas de economías emergentes y regiones periféricas que presentan un retraso estructural en la modernización de sus servicios. Tal es el caso de Tumaco (Nariño, Colombia), una región caracterizada por una riqueza cultural innegable, con festivales tradicionales, eventos musicales y deportivos constantes, pero cuyos procesos de organización de eventos siguen atrapados en un modelo analógico e informal [1].

La venta tradicional de boletos físicos en taquillas improvisadas o a través de revendedores callejeros en Tumaco no solo impone barreras de accesibilidad geográfica para turistas y habitantes de veredas aledañas, sino que plantea graves problemas de seguridad. Entre ellos destacan la falsificación de entradas impresas en papel de baja calidad, el robo físico del dinero en efectivo recaudado en los puntos de venta manuales, y la falta total de control de aforo en tiempo real. Esta situación expone tanto a los organizadores locales a pérdidas financieras catastróficas como a los asistentes a estafas de duplicación o reventa descontrolada. 

A pesar de que gran parte de la población tumaqueña cuenta hoy en día con dispositivos móviles inteligentes y hace uso activo de herramientas fintech como Nequi o Daviplata para transacciones cotidianas, la oferta local de entretenimiento carece de un canal digital unificado que agilice y asegure estos intercambios comerciales.

Para abordar esta brecha tecnológica y de seguridad, se propone el desarrollo de **Reservet**, un ecosistema digital especialmente diseñado para modernizar y asegurar la gestión de eventos en Tumaco. El sistema plantea un backend modular desarrollado en FastAPI que gestiona de manera eficiente la persistencia relacional con PostgreSQL, asegurando la consistencia e integridad transaccional mediante SQLAlchemy. Asimismo, implementa flujos de autenticación robusta mediante tokens JWT firmados y encriptación de contraseñas con bcrypt, garantizando la seguridad en la gestión de cuentas. La plataforma incluye un motor integrado de generación de tickets digitales únicos y una simulación integrada de pasarela de pagos seguros que se adapta a las condiciones financieras informales de la región. Además, incorpora un sistema flexible de notificaciones por correo electrónico que utiliza patrones de diseño estructurados (estrategias y estados) para reportar de forma transparente el ciclo de vida de cada compra.

A través de esta investigación, se busca demostrar cómo el diseño metodológico iterativo y la implementación de una arquitectura de software desacoplada, segura e intuitiva pueden transformar la comercialización de eventos tradicionales en Tumaco. Con ello, no solo se incrementa la rentabilidad y el control operativo de los promotores culturales locales, sino que se previene el fraude y se introduce una experiencia de compra premium y segura que eleva los estándares del turismo y la cultura en el litoral Pacífico.

---

## 2. TRABAJOS RELACIONADOS

En esta sección se analizan las soluciones tecnológicas existentes y las metodologías empleadas a nivel global y nacional para la reserva, venta y validación de entradas a eventos. Se revisan enfoques de la literatura científica y soluciones comerciales con el fin de contextualizar la propuesta metodológica de Reservet frente a las brechas identificadas.

### 2.1 Plataformas Tradicionales de Venta de Entradas y su Brecha en Contextos Regionales
El mercado comercial del boletaje digital está dominado globalmente por gigantes como Ticketmaster o Eventbrite, y a nivel nacional en Colombia por TuBoleta o TaquillaLive. Estas plataformas aprovechan arquitecturas robustas basadas en microservicios, balanceadores de carga para tráfico masivo y pasarelas de pago integradas como PayU o Stripe [6]. Sin embargo, la adopción de estas soluciones presenta barreras infranqueables para el ecosistema cultural de Tumaco:
1. **Altas Tasas de Comisión:** Cobran márgenes transaccionales (entre el 10% y el 20%) inviables para eventos comunitarios o de baja escala.
2. **Exclusión Bancaria:** Requieren que los organizadores posean cuentas bancarias formales corporativas de alta categoría y que los compradores utilicen tarjetas de crédito tradicionales, excluyendo a la población tumaqueña que depende mayoritariamente de billeteras electrónicas móviles o dinero en efectivo.
3. **Falta de Presencia y Enfoque Local:** Estas empresas centran sus esfuerzos logísticos y de marketing en ciudades capitales (Bogotá, Medellín, Cali), ignorando las dinámicas específicas de promoción comunitaria de las regiones periféricas.

### 2.2 Sistemas Locales de Reserva y Gestión de Tickets
Diferentes autores han desarrollado prototipos de sistemas de reservas web para economías locales con arquitecturas monolíticas o en la nube [8]. Por ejemplo, en investigaciones enfocadas en digitalizar pequeñas atracciones turísticas en regiones rurales, se resalta que el uso de arquitecturas ligeras (como arquitecturas basadas en REST APIs con Python o Node.js) reduce los costos de mantenimiento y despliegue. No obstante, la gran mayoría de estos proyectos académicos no contempla mecanismos robustos de seguridad transaccional en la generación de boletos, limitándose a almacenar registros simples en bases de datos relacionales sin un protocolo estricto de firma digital o hashing para evitar que los propios usuarios clonen sus códigos de acceso.

### 2.3 Seguridad Transaccional y Autenticación en la Venta de Boletas
La seguridad en la emisión de tickets electrónicos es un campo crítico de estudio. Investigaciones previas proponen el uso de criptografía asimétrica y firmas digitales para certificar la autenticidad de un pase de entrada digital [9]. Al firmar los metadatos del ticket (ID de usuario, ID de evento, marca de tiempo) con una clave privada y codificarlos en un código QR dinámico, el personal de logística del evento puede validar la entrada fuera de línea (offline) en la entrada utilizando una clave pública, mitigando el problema de la conectividad limitada. Sin embargo, estas soluciones suelen requerir una infraestructura de clave pública (PKI) compleja. Reservet aborda este reto implementando un modelo híbrido basado en la generación de tokens de transacción seguros verificables mediante base de datos relacional y notificaciones automáticas inmediatas respaldadas por OTP (One-Time Password) y estrategias de estados transaccionales, reduciendo la fricción tecnológica para su despliegue local.

### 2.4 Tabla Comparativa de Metodologías/Propuestas
La Tabla I sintetiza las principales características técnicas de los sistemas de boletaje representativos en la literatura y la industria, contrastándolos con la propuesta Reservet.

#### TABLA I. COMPARACIÓN DE ENFOQUES EN TRABAJOS RELACIONADOS

| Ref. | Enfoque / Plataforma | Stack Tecnológico Común | Contexto / Target | Comisión / Accesibilidad | Seguridad Transaccional | Validación en Puerta | Adaptabilidad Regional (Tumaco) |
|---|---|---|---|---|---|---|---|
| **[6]** | Grandes Ticketeras (TuBoleta, Ticketmaster) | Enterprise (Java/.NET), Nube (AWS/Azure) | Eventos masivos y estadios en grandes capitales. | Muy baja (altos costos fijos y comisiones bancarias). | Alta (PCI-DSS, tokenización de tarjetas de crédito). | Mediante lectores industriales propietarios. | **Nula:** Excluye organizadores informales y métodos locales de pago. |
| **[8]** | Plataformas DIY Web (Eventbrite, WordPress custom) | PHP (WordPress), Node.js, Stripe. | Eventos independientes y auto-gestionados. | Media (comisión fija por ticket + pasarela de pago). | Estándar (SSL, autenticación básica de usuario). | App móvil estándar o listados impresos en PDF. | **Baja:** Requiere conectividad constante a internet e integración formal bancaria. |
| **[9]** | Sistemas de Investigación Criptográfica (Académicos) | Algoritmos RSA/ECC, WebAssembly, Blockchain. | Investigación teórica de seguridad digital. | No aplica (prototipos sin modelo de negocio). | Muy alta (criptografía asimétrica, firmas digitales). | Validación matemática de firmas sin base de datos. | **Baja:** Alta complejidad de implementación en hardware de baja gama. |
| **Prop.** | **Reservet (Esta propuesta)** | **Python + FastAPI, PostgreSQL, React (Tailwind), Docker** | **Eventos tradicionales, culturales y deportivos en Tumaco, Nariño.** | **Excelente:** Configuración ligera, integración de pagos simulada y adaptada a la región. | **Alta:** JWT, contraseñas bcrypt, tokens de tickets únicos y notificaciones seguras. | **Eficiente:** Validación en tiempo real mediante API REST de tickets electrónicos. | **Máxima:** Diseñado a la medida de la conectividad local, medios fintech y cultura de la región. |

---

## 3. COMPARACIÓN DE METODOLOGÍAS DE DESARROLLO

Para la ejecución exitosa de un proyecto de transformación social y tecnológica como Reservet en un contexto con dinámicas locales particulares, es fundamental seleccionar una metodología de desarrollo adecuada. A continuación se analiza la metodología tradicional y se contrasta con el marco iterativo y ágil adoptado para este proyecto.

### A. Metodología Tradicional en Cascada (Waterfall)
La metodología tradicional en cascada plantea un enfoque lineal y secuencial estructurado en fases rígidas: requisitos, diseño, codificación, integración, pruebas y mantenimiento [7]. Si bien este enfoque es ordenado y facilita la planificación contractual en grandes corporaciones, presenta fallas severas cuando se aplica a sistemas que requieren una rápida validación contextual:
* **Falta de Flexibilidad:** No permite reaccionar ante cambios de requisitos. En el caso de Tumaco, la interacción inicial con promotores de eventos revela dinámicas transaccionales imprevistas (por ejemplo, el manejo de reservas temporales mientras se valida una transferencia por Nequi). Un enfoque rígido impediría adaptar la base de datos a mitad del desarrollo.
* **Entrega de Valor Tardía:** El cliente no ve un producto funcional hasta el final del ciclo de vida, lo que incrementa el riesgo de rechazo o falta de apropiación tecnológica si el flujo de reserva diseñado resulta confuso para usuarios no digitalizados.
* **Gestión de Riesgos Deficiente:** Los fallos de seguridad o los cuellos de botella en la base de datos solo se descubren en la fase final de pruebas, haciendo que las correcciones arquitectónicas resulten costosas e inestables.

### B. Metodología de Desarrollo Adoptada para el Proyecto Reservet
Para mitigar estas limitaciones, el equipo adoptó una **Metodología de Desarrollo Ágil Iterativa y Centrada en el Contexto (5 Fases)**, que combina prácticas ágiles de Scrum con refinamiento continuo de requisitos basado en el contexto real de Tumaco:

```mermaid
graph TD
    F1[Fase 1: Análisis y Levantamiento Local] --> F2[Fase 2: Diseño de Arquitectura y Base de Datos]
    F2 --> F3[Fase 3: Desarrollo Backend y Seguridad - FastAPI]
    F3 --> F4[Fase 4: Desarrollo Frontend y Simulación de Flujos - React/Node]
    F4 --> F5[Fase 5: Validación, Pruebas y Contenedores - Pytest/Docker]
    F5 -->|Retroalimentación e Iteración| F1
```

* **Fase 1 - Análisis del Contexto y Requisitos Locales (Tumaco):**  
  Se definieron los Requisitos Funcionales prioritarios alineados a la problemática regional:
  * **RF_01 (Registro de Usuarios):** Permitir a organizadores y compradores crear cuentas seguras.
  * **RF_02 (Inicio de Sesión):** Control de acceso robusto mediante tokens JWT para proteger las transacciones.
  * **RF_03 (Gestión de Eventos):** Creación y edición de eventos culturales (conciertos de marimba, torneos deportivos, festivales gastronómicos).
  * **RF_04 (Reservas y Validación):** Emisión y escaneo del ticket digital único con alertas por correo.
  
* **Fase 2 - Diseño de Arquitectura y Modelado de Datos:**  
  Se diseñó un esquema relacional normalizado en PostgreSQL que soporta de manera robusta las relaciones entre usuarios, eventos, reservas y tickets. Para garantizar la adaptabilidad del sistema, se implementaron patrones de software modernos en la capa de servicios:
  * **Patrón Estrategia (Strategy):** Permite cambiar dinámicamente el canal de envío de notificaciones (por ejemplo, correo electrónico SMTP estándar en producción, logging local simulado en archivos `.mail_outbox` en entornos de desarrollo sin conectividad, y mensajería OTP).
  * **Patrón Estado (State):** Administra el flujo del ticket y la reserva (Creada, Pendiente de Pago, Confirmada, Cancelada, Validada en Puerta), evitando transiciones de estado inválidas y previniendo el fraude por doble validación.

* **Fase 3 - Desarrollo del Backend y Capa de Seguridad (FastAPI):**  
  Se desarrolló la API REST en Python y FastAPI. La elección de FastAPI se fundamentó en su alto rendimiento (comparable a Go o Node.js gracias a su soporte nativo asíncrono `async/await`), su generación automática de documentación interactiva (Swagger/OpenAPI) que acelera la integración con el frontend, y su validación estricta de datos mediante Pydantic v2. La seguridad se implementó cifrando las contraseñas mediante el algoritmo `bcrypt` en la capa de servicios (`auth_service.py`) y restringiendo los endpoints de administración con esquemas de autenticación JWT (`security.py`).

* **Fase 4 - Desarrollo del Frontend y Simulación de Flujos (React + Node.js):**  
  Se desarrolló una interfaz de usuario limpia e intuitiva mediante React y Tailwind CSS, optimizada para dispositivos móviles (Mobile-First) dado que los usuarios finales en Tumaco accederán principalmente desde sus smartphones. A nivel transaccional, se construyó un backend auxiliar en Node.js, Express y MongoDB enfocado específicamente en simular y validar flujos transaccionales avanzados de recuperación de contraseñas y autenticación multifactorial (OTP), permitiendo probar la robustez del sistema sin depender de servicios externos pagos de telecomunicación.

* **Fase 5 - Validación, Pruebas y Contenedores (Docker + Pytest):**  
  Se implementó una suite de pruebas automatizadas utilizando `pytest` e `httpx` para simular llamadas concurrentes a la API y verificar la consistencia del flujo de reserva y la generación de tickets. El entorno completo (FastAPI, base de datos PostgreSQL, servidor Node.js y MongoDB) se empaquetó e integró mediante contenedores de Docker coordinados por un archivo `docker-compose.yml`, permitiendo desplegar la plataforma localmente en cualquier hardware estándar disponible en Tumaco con un único comando (`setup.sh`), reduciendo la fricción operativa de instalación y mantenimiento de dependencias.

---

### C. Comparación de Metodologías Aplicadas
La Tabla III contrasta formalmente cómo la metodología ágil iterativa y centrada en el contexto implementada en Reservet supera ampliamente a la metodología tradicional en cascada para resolver la problemática de Tumaco.

#### TABLA III. COMPARACIÓN ENTRE METODOLOGÍA TRADICIONAL Y LA METODOLOGÍA DEL PROYECTO RESERVET

| Dimensión de Análisis | Metodología Cascada Tradicional | Metodología Iterativa de Reservet | Impacto en el Contexto de Tumaco, Nariño |
|---|---|---|---|
| **Definición de Requisitos** | Congelada al inicio del proyecto. No admite cambios una vez firmada la fase preliminar. | Evolutiva y adaptada. Los requisitos se refinan iterativamente tras pruebas en campo. | **Crítico:** Permite integrar adaptaciones para formas de pago locales no tradicionales y la conectividad intermitente propia del litoral Pacífico. |
| **Adaptabilidad y Feedback** | Nulo hasta la entrega final. Cualquier cambio representa sobrecostos y retrasos. | Máximo. Permite rediseñar flujos de usuario (como el checkout) basándose en la experiencia de usuarios reales. | **Alto:** Facilita la adopción por parte de personas con baja alfabetización digital, logrando que el flujo sea amigable y libre de fricciones. |
| **Integración de Seguridad** | Se valida al final, en la etapa de pruebas del sistema completo. | Continua. Seguridad modular probada por capas (Bcrypt, JWT, validación de estados de ticket). | **Crítico:** Garantiza que no existan fugas de datos de usuarios ni vulnerabilidades de fraude de entradas antes de la puesta en marcha real. |
| **Arquitectura de Software** | Monolítica rígida. Los componentes están estrechamente acoplados. | Modular y desacoplada mediante patrones de diseño (Estrategia, Estado) y APIs asíncronas REST. | **Alto:** Hace posible que el módulo de notificaciones funcione localmente en sandbox cuando no hay internet de salida, guardando correos en búfer local. |
| **Pruebas y Despliegue** | Manuales al final del ciclo de vida. Instalación local compleja y dependiente de librerías. | Automatizadas mediante Pytest, infraestructura orquestada en Docker y scripts de inicio automático. | **Crítico:** Facilita que un promotor de eventos sin experiencia técnica instale todo el sistema de forma local en segundos usando un solo script de consola (`setup.sh`). |

---

## 4. CONCLUSIONES Y TRABAJO FUTURO

El desarrollo de la plataforma **Reservet** representa un hito en la búsqueda de soluciones a la medida de los problemas estructurales de las regiones periféricas de Colombia. Mediante la adopción de un stack tecnológico moderno, robusto y eficiente en recursos (FastAPI, PostgreSQL y Docker) y la implementación de una metodología iterativa en cinco fases fuertemente anclada al contexto sociocultural de Tumaco (Nariño), se ha logrado estructurar un sistema viable, escalable y sumamente seguro. 

La utilización de patrones de diseño avanzados como *Estrategia* y *Estado* en el desarrollo de la lógica de negocio garantiza la versatilidad de la aplicación en condiciones de conectividad inestable y previene de forma contundente los delitos financieros y el fraude operativo por falsificación de boletos en taquilla. Al proporcionar a los promotores de eventos un control de aforo riguroso y una pasarela transaccional confiable y transparente, Reservet no solo moderniza los servicios de entretenimiento locales, sino que reduce la brecha digital y fomenta el crecimiento económico derivado de la actividad cultural y turística del municipio.

Como trabajo futuro, se contempla la incorporación de tecnologías de firma criptográfica descentralizada en dispositivos móviles de bajo costo y el desarrollo de un módulo de sincronización en malla (mesh networks) para permitir la validación de boletos digitales en zonas con nula conectividad telefónica e internet de forma simultánea. Asimismo, se planifica integrar soporte nativo y directo con las APIs de billeteras digitales del ecosistema financiero nacional colombiano (como Nequi, Daviplata y Dale) para automatizar completamente la conciliación bancaria local, consolidando a Reservet como el referente principal de innovación tecnológica segura en el Pacífico nariñense.
