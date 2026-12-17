# TA-TAR-02 — SUM · Priorización de requisitos

- Asignatura: Ingeniería de Requerimientos (ISR-401), paralelo A.
- Estudiante: Contreras Chávez Kevin Germán.
- Dominio asignado: 22, agencia de encomiendas (envíos, rastreo y entregas).
- Actividad individual.
- Fecha límite de los commits: 16 de diciembre de 2026, 23:59.

## Estructura

| Archivo o carpeta | Contenido |
|---|---|
| [main.tex](main.tex) | Fuente del informe |
| [main.pdf](main.pdf) | Informe compilado |
| [referencias.bib](referencias.bib) | Referencias bibliográficas |
| [guia.pdf](guia.pdf) | Guía-rúbrica de la actividad |
| [datos](datos/) | CSV originales, control, resultados y scripts |
| [evidencias/MANIFIESTO.md](evidencias/MANIFIESTO.md) | Participación anónima |

## Compilar el informe

Compilador verificado: Tectonic (incluye el procesamiento de BibTeX). Desde la raíz del repositorio:

    cd TA-TAR-02
    tectonic main.tex

También se proporciona la secuencia equivalente para pdfLaTeX en TeX Live completo (verificar la instalación local):

    cd TA-TAR-02
    pdflatex -interaction=nonstopmode -halt-on-error main.tex
    bibtex main
    pdflatex -interaction=nonstopmode -halt-on-error main.tex
    pdflatex -interaction=nonstopmode -halt-on-error main.tex

Dependencias: TeX Live completo o MiKTeX, pdfLaTeX, BibTeX, geometry, longtable, booktabs, array, tabularx, xcolor, amsmath, hyperref, fancyhdr, microtype y estilo IEEEtran. El archivo principal es main.tex. En Overleaf se debe conservar la carpeta y escoger pdfLaTeX.

La compilación de control se ejecutó con Tectonic y no dejó referencias sin resolver.

## Reproducir los cálculos

    cd datos
    python calculos.py
    python calculos2.py

Python 3, biblioteca estándar. El segundo script valida que cada votante distribuya 100 puntos; los CSV derivados se regeneran y la correlación se registra en spearman.txt. La tabla de MoSCoW se lee de main.tex. Los datos corregidos contienen tres respuestas válidas, con 300 puntos en total.

## Protección de información

Los datos están codificados; no se publican nombres, correos, teléfonos ni otros identificadores personales. Los intentos de votación que no sumaban 100 se preservan por trazabilidad, sin incluirlos en los cálculos válidos.
