# FORM-TL-03 - Taller de casos de uso del PFC

## Datos informativos

- Universidad: Universidad Técnica Estatal de Quevedo.
- Carrera: Ingeniería en Software.
- Asignatura: Ingeniería de Requerimientos (ISR-401).
- Estudiante: Contreras Chávez Kevin Germán.
- Grupo de origen: CEV.
- Nivel: Cuarto nivel.
- Paralelo: A.
- Docente: Gleiston Cicerón Guerrero Ulloa, PhD.
- Periodo: 2026-2027 SPA.

## Proyecto

Sistema para la identificación temprana de dificultades académicas mediante el análisis de indicadores de rendimiento estudiantil.

## Organización del equipo

Debido al retiro de Angelo Maximiliano Espinoza Pivaque y David Octavio Vaca Romero, Kevin Germán Contreras Chávez continúa con el desarrollo de la actividad.

La modalidad individual queda sujeta a la autorización del docente.

## Contenido del taller

- Dos actores identificados.
- Doce casos de uso representados en UML.
- Relaciones include y extend justificadas.
- Tres casos de uso detallados.
- Flujos principales, alternativos y de excepción.
- Dos historias de usuario con criterios de aceptación.
- Trazabilidad con los requisitos candidatos.
- Evidencia del modelado en Draw.io.
- Bibliografía en formato IEEE.

## Archivos

- main.tex: documento fuente LaTeX.
- main.pdf: informe compilado.
- referencias.bib: bibliografía.
- FORM_TL_03_CEV.zip: proyecto fuente completo.
- caratula.pdf: carátula de entrega.
- modelos/casos_de_uso.drawio: modelo UML editable.
- figuras/casos_de_uso.png: diagrama exportado.
- evidencias/evidencia_drawio.png: evidencia visual.

## Fuentes de requisitos

Se utilizan los registros de elicitación y requisitos candidatos de GA-PE-02 del grupo CEV.

https://github.com/Espinoza-A-1006/ISR401-CEV/tree/main/PE-U2

## Compilación

Compilador: pdfLaTeX.
Procesador bibliográfico: Biber.
Documento principal: main.tex.

### Overleaf

1. Descargar FORM_TL_03_CEV.zip.
2. Crear un proyecto mediante Upload Project.
3. Seleccionar pdfLaTeX como compilador.
4. Seleccionar main.tex como documento principal.
5. Recompilar.

### Compilación local

    pdflatex -interaction=nonstopmode -halt-on-error main.tex
    biber main
    pdflatex -interaction=nonstopmode -halt-on-error main.tex
    pdflatex -interaction=nonstopmode -halt-on-error main.tex

El proyecto fue comprobado mediante una compilación desde una copia limpia, con generación correcta del informe de siete páginas.

## Protección de datos

Los audios originales, consentimientos firmados y transcripciones se conservan en almacenamiento privado.

## Limitaciones y uso de IA

Las reglas institucionales propuestas requieren validación con los responsables académicos.

La asistencia generativa y sus limitaciones se declaran en la sección 7 del informe. Su admisibilidad está sujeta a las disposiciones del docente.

## Dependencias de compilación

- TeX Live o MiKTeX.
- pdfLaTeX.
- Biber.
- Paquetes inputenc, fontenc, geometry, graphicx,
  xcolor, hyperref, tabularx, array y biblatex.
- Estilo bibliográfico biblatex-ieee.

## Manifiesto de evidencias

Las evidencias de elicitación corresponden a la
actividad GA-PE-02 del grupo CEV.

El manifiesto contiene la identificación de las
evidencias y sus huellas digitales SHA-256.

https://github.com/Espinoza-A-1006/ISR401-CEV/blob/main/PE-U2/evidencias/MANIFIESTO.md

Los archivos originales se conservan en almacenamiento
institucional privado con acceso autorizado al docente.
