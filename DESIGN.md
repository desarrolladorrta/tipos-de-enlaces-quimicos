---
name: "Tipos de enlaces químicos"
description: "Laboratorio de aula interactivo para observar, comparar y explicar el comportamiento de los electrones."
colors:
  board: "#123b38"
  board-light: "#1c514b"
  paper: "#eef1e9"
  chalk: "#f7f8f2"
  ink: "#17312f"
  ink-soft: "#526a66"
  ionic: "#a64b0e"
  covalent: "#237fa0"
  metal: "#a64d3b"
  action: "#f3b657"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.035em"
    fontVariation: '"wdth" 90'
  headline:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.035em"
    fontVariation: '"wdth" 90'
  title:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.035em"
    fontVariation: '"wdth" 90'
  body:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "0.83rem"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0.1em"
rounded:
  sm: "0.5rem"
  md: "0.875rem"
  lg: "1.5rem"
components:
  button-action:
    backgroundColor: "{colors.action}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.2rem"
  button-dark:
    backgroundColor: "{colors.board}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.2rem"
  button-outline:
    backgroundColor: "transparent"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.9rem"
  route-chip:
    textColor: "{colors.ink-soft}"
    rounded: "10rem"
    padding: "0.45rem 0.7rem"
  card-knowledge:
    rounded: "{rounded.md}"
  input-glossary:
    rounded: "{rounded.sm}"
    padding: "0.65rem 0.8rem"
---

# Design System: Tipos de enlaces químicos

## Overview

**Creative North Star: "Laboratorio de aula"**

La interfaz convierte una lección de química en una mesa de observación: una pizarra verde profunda presenta el fenómeno, el papel mineral sostiene la lectura y los modelos se comportan como instrumentos que el estudiante puede activar. El carácter es moderno, académico y cercano; la expresión científica nace de retículas, órbitas, partículas, fórmulas y estados manipulables, no de decoración ajena al contenido.

La densidad es guiada y espaciosa. Cada estación alterna explicación breve, modelo visual, aplicación y comprobación, con suficiente contraste material para mantener visible la secuencia. La identidad institucional permanece contenida en el encabezado y el pie, mientras el lenguaje del laboratorio conduce la experiencia.

**Key Characteristics:**
- Pizarra oscura para apertura, demostraciones y decisiones de alto contraste.
- Papel claro y superficies blancas para lectura prolongada y evaluación.
- Un color estable por familia de enlace, siempre unido a texto, símbolos o estructura.
- Diagramas científicos construidos con geometría de interfaz y movimiento explicativo.
- Controles táctiles, legibles y con foco visible para trabajo autónomo.

## Colors

La paleta combina verdes de pizarra y neutros minerales con tres acentos disciplinares y un amarillo de acción que funciona como tiza luminosa.

### Primary
- **Pizarra profunda:** campo de inmersión para el hero, cabeceras, herramientas de decisión, navegación activa y acciones oscuras.
- **Pizarra iluminada:** variación de estado para selección, bordes activos y controles sobre superficies claras.
- **Tiza de acción:** llamada principal, progreso, electrones móviles y foco de teclado; señala actividad, no una categoría química.

### Secondary
- **Óxido iónico:** identifica transferencia, cationes, fórmulas y estaciones del enlace iónico.
- **Azul covalente:** identifica compartición, polaridad, moléculas y electrones enlazantes.
- **Cobre metálico:** identifica redes metálicas, propiedades y ejemplos de metales.

### Neutral
- **Papel mineral:** fondo continuo del recurso y soporte de la ruta lateral.
- **Tiza clara:** superficie de diálogo y contraste suave sobre la base mineral.
- **Tinta de laboratorio:** texto principal y controles de máxima legibilidad.
- **Tinta suave:** explicaciones secundarias, metadatos y navegación inactiva.

### Named Rules
**The Station Color Rule.** Iónico, covalente y metálico conservan su acento propio; el amarillo de acción no sustituye esos significados.

**The Board and Paper Rule.** La pizarra concentra inmersión y manipulación; el papel concentra lectura y comparación.

## Typography

**Display Font:** Bricolage Grotesque (con Trebuchet MS y sans-serif como respaldo)  
**Body Font:** Source Sans 3 (con Segoe UI y sans-serif como respaldo)

**Character:** Bricolage Grotesque aporta una voz condensada, expresiva y de aula técnica a títulos, fórmulas y símbolos. Source Sans 3 mantiene instrucciones, explicaciones y respuestas claras durante una lectura extensa.

### Hierarchy
- **Display:** titular de apertura, balanceado y de anchura contenida; en móvil reduce escala y cierra el interlineado para conservar impacto sin desbordar.
- **Headline:** títulos de estación amplios y compactos, usados una vez por bloque principal.
- **Title:** nombres de laboratorios, propiedades y subtemas; mantiene la misma construcción condensada del sistema.
- **Body:** explicación académica y texto de controles; las introducciones se limitan aproximadamente a 54-64 caracteres por línea visual.
- **Label:** estados, leyendas y metadatos breves en negrita, normalmente en mayúsculas y con espaciado amplio.

### Named Rules
**The Two Voices Rule.** Bricolage Grotesque nombra y estructura; Source Sans 3 explica y guía. No se intercambian sus funciones en texto corrido.

## Layout

El escritorio usa un contenedor máximo de 76rem. Tras el hero de dos columnas, el aprendizaje se organiza con una ruta lateral fija de 15.5rem y una columna flexible de contenido; los encabezados de estación también distribuyen título y explicación en dos columnas. Las secciones respiran con bloques verticales fluidos entre 5rem y 8rem, mientras laboratorios y síntesis agrupan contenido mediante paneles de una a tres columnas.

La adaptación ocurre en tres cortes observados. A 1080px se estrecha la ruta y los laboratorios complejos pasan a una columna; a 820px la ruta lateral se sustituye por navegación horizontal fija y el contenido se vuelve lineal; a 560px se compactan tipografía, modelos atómicos, controles y tablas para interacción táctil. Los grupos conservan su orden pedagógico al apilarse.

**The Guided Sequence Rule.** La composición puede colapsar, pero explicación, interacción, aplicación y comprobación mantienen siempre ese orden de lectura.

## Elevation & Depth

La profundidad es híbrida y reservada. Bordes finos y cambios tonales separan la mayoría de superficies; la sombra ambiental aparece en laboratorios principales, paneles flotantes, toast y diálogo. Los modelos añaden profundidad mediante capas internas, halos de partículas, retículas y transparencias, sin convertir cada tarjeta en un objeto elevado.

### Shadow Vocabulary
- **Elevación ambiental:** sombra verde difusa reutilizada por laboratorios, panel de objetivos y notificaciones.
- **Acción elevada:** sombra corta y oscura bajo la llamada principal; desaparece en acciones secundarias.
- **Escena profunda:** sombra amplia sobre el escenario inicial para separarlo de la pizarra.
- **Modal:** sombra de mayor alcance junto con fondo oscurecido y desenfoque del plano posterior.

### Named Rules
**The Selective Elevation Rule.** Las superficies de lectura permanecen planas; solo se elevan los instrumentos, las capas temporales y los focos de interacción.

## Shapes

Los contenedores rectangulares usan tres niveles de redondeo: compacto para controles y opciones, medio para tarjetas y grupos, y amplio para laboratorios, demostraciones y diálogo. Las partículas, átomos, indicadores de progreso y estados breves son circulares o de cápsula completa. Las líneas finas, retículas y órbitas equilibran esa suavidad con precisión técnica.

**The Instrument Shape Rule.** Los radios amplios pertenecen a estaciones completas; los controles internos usan el radio compacto y los objetos atómicos conservan geometría circular.

## Components

### Buttons
- **Shape:** controles rectangulares compactos con altura táctil consistente; iconos lineales acompañan, no reemplazan, las etiquetas principales.
- **Primary:** fondo de tiza de acción, texto oscuro, peso alto y leve elevación; al pasar el cursor aclara y sube discretamente.
- **Dark:** fondo de pizarra y texto claro para comprobar respuestas sobre papel; permanece plano.
- **Outline / Text:** contorno translúcido sobre fondos oscuros o subrayado simple para acciones auxiliares.
- **Focus:** todos los botones, enlaces, campos y resúmenes reciben un contorno de tiza de acción separado del elemento.

### Chips
- **Style:** cápsulas compactas para ruta móvil, pistas de interacción, estados y etiquetas del modelo.
- **State:** la ruta activa invierte a pizarra con texto claro; otros chips conservan un fondo tonal asociado a su estación.

### Cards / Containers
- **Corner Style:** radio medio para evaluación y agrupaciones; radio amplio para laboratorios interactivos.
- **Background:** superficies claras para lectura y paneles oscuros para modelos o decisiones.
- **Shadow Strategy:** plana por defecto; elevación ambiental solo en contenedores protagonistas.
- **Border:** línea fina de bajo contraste para separar opciones, tablas y tarjetas sin depender de sombra.
- **Internal Padding:** fluido en contenedores principales y compacto en opciones repetidas.

### Inputs / Fields
- **Style:** campo de búsqueda blanco dentro de un contenedor compacto, con icono lineal, borde suave y control nativo sin borde interno.
- **Focus:** contorno externo de acción; sliders, radios y casillas usan el color semántico de su contexto.
- **Error / Disabled:** la retroalimentación combina color con texto explícito; controles deshabilitados reducen opacidad y cambian el cursor.

### Navigation
- **Desktop:** ruta vertical persistente con nodos circulares, línea de avance y estados activo/completado diferenciados por relleno y texto.
- **Mobile:** fila horizontal desplazable de chips bajo la barra de progreso; el estado activo usa inversión clara sobre pizarra.

### Scientific Models
Los átomos, enlaces, nubes electrónicas y redes son componentes de interfaz, no ilustraciones decorativas. Cada modelo ofrece etiqueta accesible, estado visible y una relación directa entre el movimiento observado y la explicación contigua.

## Do's and Don'ts

### Do:
- **Do** usar la pizarra para introducir o manipular un fenómeno y el papel para desarrollarlo con calma.
- **Do** mantener el acento iónico, covalente o metálico junto a una señal textual, simbólica o estructural.
- **Do** construir modelos con círculos, líneas, retículas y partículas coherentes con el lenguaje existente.
- **Do** conservar el foco visible y respetar la reducción de movimiento en toda interacción nueva.
- **Do** apilar los bloques sin alterar la secuencia pedagógica cuando disminuye el ancho disponible.

### Don't:
- **Don't** convertir el amarillo de acción en un cuarto color de contenido químico.
- **Don't** elevar todas las tarjetas ni reemplazar la jerarquía tonal por sombras generalizadas.
- **Don't** usar Bricolage Grotesque para párrafos largos o Source Sans 3 para los títulos protagonistas.
- **Don't** depender solo del color para comunicar avance, selección, corrección o tipo de enlace.
- **Don't** añadir fotografía o ilustración ornamental cuando el fenómeno puede explicarse con el sistema gráfico científico existente.
