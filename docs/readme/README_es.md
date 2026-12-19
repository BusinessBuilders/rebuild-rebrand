<div align="center">

<img src="../assets/rebuild-rebrand-logo.png" alt="Logotipo de Rebuild & Rebrand: el monograma R&R sobre el nombre" width="200">

# Rebuild & Rebrand

**Understand. Reimagine. Rebuild.**

¿Ves una función que te gusta? Entiende cómo funciona, hasta el nivel binario.<br />
Pregunta a tu agente de programación por una aplicación, un juego o un sitio web. R&R le permite mirar por dentro,<br />
explicar cómo funciona una función, mostrar las pruebas y crear una versión para tu proyecto.

[![Licencia MIT](https://img.shields.io/badge/license-MIT-4F8CFF?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · **Español** · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../../INSTALL.md"><img alt="Empezar" src="https://img.shields.io/badge/Get%20started-4F8CFF?style=for-the-badge" height="40"></a> <a href="https://github.com/BusinessBuilders/rebuild-rebrand"><img alt="Ver en GitHub" src="https://img.shields.io/badge/View%20on%20GitHub-23262D?style=for-the-badge&logo=github&logoColor=white" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Tu agente de programación pregunta a R&R qué hace /usr/bin/true. R&R lo abre en Hopper, encuentra el punto de entrada en 0x100000368 y muestra las dos instrucciones: mov w0, #0x0 y ret. El programa indica que todo ha ido bien y termina." width="1000" />

<sub>R&R abriendo un programa real en Hopper para un agente. La respuesta llega con las instrucciones que la respaldan.</sub>

</div>

## Qué hace R&R

¿Has visto una función en una aplicación que quieres en tu propio producto? Pide
a tu agente que la investigue con R&R. Puede inspeccionar la aplicación sin su
código fuente, explicar cómo funciona la función, mostrar las pruebas y crear
una versión para tu proyecto.

R&R conecta tu agente con herramientas para inspeccionar binarios nativos,
aplicaciones JavaScript y Electron, ensamblados .NET, aplicaciones Android,
firmware, sitios web y actividad de ejecución y de red grabada. También puedes
usar las mismas herramientas desde la terminal. El análisis se hace en tu
ordenador, y los resultados incluyen las pruebas y las limitaciones que
sustentan cada conclusión.

## Instalación

El paquete de npm `rebuild-rebrand` todavía no está publicado, así que por ahora
R&R se instala desde el código fuente. Con [Node.js](https://nodejs.org/) y git
instalados, compílalo y añade el comando `rebuild-rebrand` a tu `PATH`:

```bash
git clone https://github.com/BusinessBuilders/rebuild-rebrand.git
cd rebuild-rebrand
npm ci --include=dev
npm run build:cached
npm link
```

Después ejecuta `rebuild-rebrand setup` desde una carpeta de confianza fuera
del proyecto que vas a analizar. Elige tu agente, aprueba el plan de
configuración y reinicia tu agente. La configuración guarda antes una copia de
seguridad de tu configuración actual. El análisis nativo puede usar Hopper,
Ghidra, IDA o Kuna si ya tienes alguno; la configuración puede instalar Hopper
por ti después de preguntarte. Luego sigue
[tu primera investigación](https://businessbuilders.github.io/rebuild-rebrand/first-investigation/).

[INSTALL.md](../../INSTALL.md) explica cada paso, las herramientas de análisis
opcionales, las actualizaciones y la desinstalación. Descarga R&R solo desde
este repositorio.

¿Nunca has usado un agente de IA? Empieza con la
[guía para principiantes](https://businessbuilders.github.io/rebuild-rebrand/guides/new-to-ai-agents/).
¿Es la primera vez que oyes el término? Lee [qué es el análisis de software](https://businessbuilders.github.io/rebuild-rebrand/guides/what-is-software-analysis/).

La configuración funciona con los [agentes compatibles](../getting-started/installation.md#supported-agents);
otros agentes que admitan servidores MCP locales pueden usar el
[registro manual](../getting-started/installation.md#mcp-registry). La
[guía de instalación](../getting-started/installation.md) también explica las
actualizaciones y la resolución de problemas.

## Casos prácticos

Cada ejemplo empieza con una sola pregunta a un agente. Lee el caso práctico
para ver las pruebas que devolvió R&R y cómo se comprobó el resultado.

### Juego del dinosaurio: cambiar su velocidad

<a href="https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/"><img src="../assets/readme/dino.jpg" alt="El juego del dinosaurio reconstruido en pleno salto con un control de velocidad, junto a la respuesta del agente: la velocidad empieza en 6 y aumenta 0,001 en cada actualización, mientras esté por debajo de 13." width="800" /></a>

Encuentra la regla que hace que el juego se acelere y reconstrúyelo con un
control de velocidad. [Juega al juego reconstruido](https://businessbuilders.github.io/rebuild-rebrand/examples/dino-lab/)

### Notion: seguir una copia desde la página hasta el portapapeles

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/"><img src="../assets/readme/notion.jpg" alt="El recorrido de la acción de copiar de Notion, desde la página, pasando por preload y el proceso principal, hasta el portapapeles de Electron, unidos por el canal notion:clipboard:write." width="800" /></a>

Sigue paso a paso cómo la aplicación de escritorio de Notion copia texto y HTML,
con el código de cada paso. [Lee el caso práctico](https://businessbuilders.github.io/rebuild-rebrand/showcase/notion/)

### Aegis: reconstruir los códigos de inicio de sesión de una app Android

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/"><img src="../assets/readme/aegis.jpg" alt="Una demostración que convierte una hora del reloj en un bloque de 30 segundos y un código de seis dígitos, junto a la respuesta del agente: la app combina el número de bloque con la clave de la cuenta." width="800" /></a>

Descubre cómo el autenticador Aegis genera sus códigos de seis dígitos y
reconstruye el cálculo con un reloj que puedes mover. [Lee el caso práctico](https://businessbuilders.github.io/rebuild-rebrand/showcase/aegis/)

### DX-Ball: recuperar la panoramización del sonido de un juego

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/"><img src="../assets/readme/dx-ball.jpg" alt="El cálculo de panoramización del sonido de DX-Ball, desde la función en 0x00406400 hasta código C mantenido y comprobado con 3.205 casos originales." width="800" /></a>

Recupera cómo la posición de un ladrillo decide desde dónde oyes el golpe, y
compara el C reconstruido con el original en 3.205 casos.
[Lee el caso práctico](https://businessbuilders.github.io/rebuild-rebrand/showcase/dx-ball/) ·
[Repositorio de reconstrucción](https://github.com/N0zoM1z0/dx-ball) de N0zoM1z0

### CTF: resolver un comprobador de flags

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/"><img src="../assets/readme/ctf.jpg" alt="Una de las máscaras del comprobador de flags seleccionando una sola posición, junto a la respuesta del agente: 26 máscaras dan 26 ecuaciones, y al resolverlas se obtiene la flag." width="800" /></a>

Encuentra las comprobaciones del reto masked squares de DownUnderCTF,
conviértelas en ecuaciones y confirma la flag con el programa original.
[Lee el caso práctico](https://businessbuilders.github.io/rebuild-rebrand/showcase/ctf/)

### TH04: recuperar los anillos de proyectiles de un juego de DOS

<a href="https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/"><img src="../assets/readme/th04.jpg" alt="Dos anillos de 16 proyectiles, uno fijo y otro apuntando al jugador, separados por 16 unidades de ángulo." width="800" /></a>

Descubre cómo el juego de PC-98 reparte un anillo de proyectiles y lo apunta
hacia el jugador. [Lee el caso práctico](https://businessbuilders.github.io/rebuild-rebrand/showcase/th04/) ·
[Repositorio de reconstrucción](https://github.com/N0zoM1z0/th04) de N0zoM1z0

[Ver todos los casos de estudio](https://businessbuilders.github.io/rebuild-rebrand/showcase/)

¿Has usado R&R en algo interesante? Compártelo en una
[issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues) o una
[pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) con el objetivo, tu
pregunta y lo que encontraste.

## Cómo funciona R&R

1. **Tú preguntas** a tu agente por una aplicación, un juego o un sitio web de
   tu ordenador.
2. **R&R mira por dentro** por tu agente, con herramientas como Hopper, Ghidra
   o IDA, y encuentra el código que hay detrás de la función.
3. **Tu agente lee las pruebas**: el código, dónde se usa y lo que aún se
   desconoce. Puede hacer a R&R preguntas de seguimiento.
4. **Tu agente usa lo que ha aprendido** para explicar la función, o para crear
   y probar una versión para tu proyecto.

Los agentes se conectan a R&R mediante MCP, y la herramienta de línea de
comandos sigue los mismos pasos.

<a id="current-status"></a>

## Qué puedes analizar

R&R abarca binarios nativos, aplicaciones JavaScript y Electron, sitios web,
ensamblados .NET, aplicaciones Android, firmware y actividad de ejecución y de
red grabada. Consulta los
[objetivos compatibles y requisitos](../reference/supported-targets.md) y las
[guías](https://businessbuilders.github.io/rebuild-rebrand/guides/).

<a id="choosing-a-deep-analysis-provider"></a>

Para la descompilación nativa, elige un proveedor compatible con el formato de
tu objetivo y con tu sistema operativo. Consulta
[elegir un proveedor de análisis en profundidad](../reference/supported-targets.md#choosing-a-deep-analysis-provider).
¿Ya usas Ghidra o IDA? Consulta [usar Ghidra o IDA con un agente de IA](https://businessbuilders.github.io/rebuild-rebrand/guides/ghidra-ida-ai-agent/).

## También incluye

- **Una herramienta de línea de comandos.** Ejecuta el mismo análisis desde tu
  terminal, por ejemplo
  `rebuild-rebrand analyze-javascript-application /path/to/app --json`.
  Consulta la [guía de CLI y Evidence](../getting-started/cli.md).
- **Entornos de práctica para agentes.** Crea una copia local de una sesión web
  grabada o de una aplicación de escritorio Linux para que un agente practique
  una tarea y compruebe su resultado. Consulta
  [Crear entornos de RL con R&R](../agent-environments-quickstart.md).

## Preguntas

¿Te preguntas si necesitas Hopper, si tu aplicación se sube a algún sitio o qué
hacer cuando algo falla? Las [preguntas frecuentes](https://businessbuilders.github.io/rebuild-rebrand/faq/)
tienen respuestas. Para cualquier otra cosa, abre una
[issue en GitHub](https://github.com/BusinessBuilders/rebuild-rebrand/issues).

## Documentación

Empieza con las [guías prácticas](https://businessbuilders.github.io/rebuild-rebrand/guides/) del sitio web.
Para opciones exactas, requisitos y contratos de resultados:

- [Instalación y configuración](../getting-started/installation.md): registro de agentes, configuración de proveedores, actualizaciones y desinstalación.
- [Preparación y resolución de problemas](../getting-started/installation.md#check-readiness-for-your-task): diagnóstico de un agente o motor de análisis concreto.
- [CLI y Evidence](../getting-started/cli.md): comandos, selección de proveedores, instantáneas, importación/exportación y estados de salida.
- [Contratos de MCP](../reference/mcp-contracts.md) y [prompts para agentes](../getting-started/mcp-prompts.md): resultados de herramientas, sesiones e investigaciones guiadas.
- [Catálogo de herramientas](../reference/mcp-contracts.md#generated-catalog): inventario generado de herramientas, proveedores y comandos de CLI.

Informa de vulnerabilidades siguiendo [SECURITY.md](../../SECURITY.md).

## Basado en REA

Rebuild & Rebrand es una distribución independiente creada a partir de
[REA](https://github.com/morluto/rea), la herramienta de análisis de software de
código abierto de [morluto](https://github.com/morluto), publicada bajo la
licencia MIT. Se construye a partir del commit de REA
`a8cfec48ca3761c1a8f73f336d2f784d07032c6e` (versión 7.1.0).

Rebuild & Rebrand lo mantiene
[Business Builders](https://github.com/BusinessBuilders). No está afiliado al
proyecto REA ni cuenta con su respaldo.

- [UPSTREAM.md](../../UPSTREAM.md): el proyecto original, el commit base exacto y cómo incorporar los cambios posteriores de REA.
- [REBRANDING.md](../../REBRANDING.md): qué cambió respecto a REA, qué se mantuvo igual por compatibilidad y cómo volver a cambiar el nombre del producto.

## Contribuir

¡Nos encantaría que ayudaras con R&R! [Abre una issue](https://github.com/BusinessBuilders/rebuild-rebrand/issues)
para informar de un error o proponer una función, o
[envía una pull request](https://github.com/BusinessBuilders/rebuild-rebrand/pulls) para mejorar el
código o la documentación. Consulta [CONTRIBUTING.md](../../CONTRIBUTING.md)
para preparar el entorno de desarrollo y las comprobaciones, y la
[guía de pruebas](../development/testing.md) para los procesos de verificación.

R&R existe gracias a todas las personas que crearon, probaron y mejoraron REA.

<a href="https://businessbuilders.github.io/rebuild-rebrand/contributors/">
  <img src="../../website/public/contributors/avatars.png" alt="Colaboradores de REA" />
</a>

## Aviso legal

Consulta [DISCLAIMER.md](../../DISCLAIMER.md) para obtener orientación sobre el
uso responsable.

La postura del proyecto sobre el uso ilegal o no autorizado abarca todas las
versiones, canales de distribución y plataformas de R&R; cada copia conserva sus
licencias aplicables.

R&R está destinado a la investigación, la educación, la interoperabilidad, la
preservación de software y el análisis de software propio o que estés autorizado
a examinar, dentro de la ley.

## Licencia

[MIT](../../LICENSE)

El código propio de R&R se distribuye bajo la licencia MIT. El material de
terceros conserva sus propias licencias y avisos de copyright; consulta los
[avisos de terceros](../../THIRD_PARTY_NOTICES.md) para ver el inventario de
dependencias, los textos de licencia conservados y las condiciones de las
herramientas externas.

**Debes obtener legalmente las herramientas comerciales y estar autorizado a
usarlas**, incluidos IDA Pro / los descompiladores de Hex-Rays, Hopper y JEB,
según sus licencias aplicables. R&R no concede ninguna licencia, clave ni
derecho de activación de herramientas. Las versiones de prueba y demostración
siguen sujetas a las condiciones del proveedor, incluidas las restricciones de
usuarios, funciones, automatización y uso compartido de resultados. No se
autorizan copias crackeadas, claves robadas, el uso compartido no autorizado de
claves ni la elusión de restricciones de licencia. Esta orientación no modifica
la licencia MIT ni las licencias de terceros.
