# EV-PRAC-02 — Parte P — Paralelo A

El archivo `main.tex` conserva el enunciado original y intercala el texto de respuestas proporcionado inmediatamente debajo de cada enunciado (T1 a T4), sin completar las respuestas faltantes. El logotipo original está en `imagenes/logo_uteq.png`.

## Compilación

En Overleaf, importar el ZIP, seleccionar `main.tex` como documento principal y elegir pdfLaTeX. Compilar dos veces para resolver las posiciones de TikZ.

En una instalación local de TeX Live o MiKTeX, desde la raíz del proyecto:

```sh
pdflatex -interaction=nonstopmode -halt-on-error main.tex
pdflatex -interaction=nonstopmode -halt-on-error main.tex
```

Dependencias: babel (español), helvet, geometry, graphicx, array, ragged2e, xcolor, tikz, microtype, fix-cm, tabularx, booktabs, fancyhdr. El logotipo está incluido.
