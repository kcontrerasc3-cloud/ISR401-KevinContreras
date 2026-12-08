# EV-PRAC-01 - Evaluación de la Unidad I

## Datos informativos

- **Universidad:** Universidad Técnica Estatal de Quevedo.
- **Facultad:** Facultad de Ciencias de la Computación.
- **Carrera:** Ingeniería en Software.
- **Asignatura:** Ingeniería de Requerimientos (ISR-401).
- **Estudiante:** Contreras Chávez Kevin Germán.
- **Nivel:** Cuarto nivel.
- **Paralelo:** A.
- **Periodo académico:** 2026-2027 SPA.
- **Evaluación:** EV-PRAC-01.
- **Caso de estudio:** FRÍOVAC.
- **Fecha de evaluación:** 18 de noviembre de 2026.
- **Fecha de corrección técnica:** 8 de diciembre de 2026.

## Repositorio

https://github.com/kcontrerasc3-cloud/ISR401-KevinContreras

## Estructura del directorio

```text
EV-PRAC-01/
├── README.md
├── main.tex
├── main.pdf
├── logoband.png
└── evidencias/
    ├── README.md
    ├── hoja-01.jpg
    ├── hoja-02.jpg
    └── evidencia-ev-cue-01.png
```

## Descripción de los archivos

| Archivo | Descripción |
|---|---|
| main.tex | Código fuente LaTeX de la evaluación. |
| main.pdf | Documento PDF compilado. |
| logoband.png | Encabezado institucional. |
| evidencias/hoja-01.jpg | Fotografía de la primera hoja manuscrita. |
| evidencias/hoja-02.jpg | Fotografía de la segunda hoja manuscrita. |
| evidencias/evidencia-ev-cue-01.png | Captura del cuestionario EV-CUE-01. |

## Requisitos de compilación

- Compilador: pdfLaTeX.
- Archivo principal: main.tex.
- Distribución completa de TeX Live o equivalente.
- Archivos de imágenes incluidos en el directorio.

### Dependencias LaTeX

- inputenc
- fontenc
- helvet
- geometry
- graphicx
- array
- tabularx
- longtable
- pdflscape
- colortbl
- xcolor
- enumitem
- fancyhdr
- lastpage
- tcolorbox
- amsmath
- natbib
- url
- needspace
- caption
- hyperref

## Compilación mediante terminal

Desde la raíz del repositorio:

```bash
cd EV-PRAC-01
pdflatex -interaction=nonstopmode -halt-on-error main.tex
pdflatex -interaction=nonstopmode -halt-on-error main.tex
```

Se realizan dos compilaciones para resolver las referencias y la numeración de las páginas.

Las referencias bibliográficas se encuentran integradas en main.tex. No se requiere ejecutar BibTeX.

## Compilación mediante Overleaf

1. Descargar el repositorio desde GitHub.
2. Descomprimir el archivo ZIP descargado.
3. Localizar la carpeta EV-PRAC-01.
4. Comprimir el contenido completo de dicha carpeta.
5. Ingresar a Overleaf.
6. Seleccionar New Project y Upload Project.
7. Cargar el archivo ZIP.
8. Seleccionar main.tex como documento principal.
9. Configurar pdfLaTeX como compilador.
10. Ejecutar la compilación.

El resultado debe ser el archivo main.pdf con las fotografías de ambas hojas manuscritas y la evidencia del cuestionario.

## Correcciones técnicas realizadas

De acuerdo con la retroalimentación docente, se realizaron las siguientes correcciones:

- Actualización de la URL del repositorio personal.
- Corrección de las rutas de las imágenes.
- Corrección de la referencia a la segunda hoja manuscrita.
- Incorporación de la evidencia del cuestionario EV-CUE-01.
- Resolución de las citas pendientes de la guía.
- Actualización del PDF compilado.
- Documentación del procedimiento de compilación.

## Integridad de la evaluación

Las correcciones realizadas corresponden a aspectos técnicos de digitalización y compilación.

No se agregaron respuestas a las actividades incompletas T2, T3 y T4 ni se modificó la fecha de la evaluación original.

## Observación bibliográfica

El archivo bibliográfico original no estaba incluido en la copia disponible. Las referencias se integraron utilizando los datos disponibles en la guía y quedan pendientes de contrastar con la bibliografía original del docente.
