"""Clasifica las respuestas Kano. Uso (desde TA-TAR-02/datos): python calculos.py"""
import csv
from collections import Counter

ESCALA = ["Me gusta", "Es lo que espero", "Me da igual", "Puedo tolerarlo", "No me gusta"]
# Filas: respuesta funcional. Columnas: respuesta disfuncional (mismo orden que ESCALA).
# A atractivo, O unidimensional, M obligatorio, I indiferente, R inverso, Q cuestionable
TABLA = ["QAAAO", "RIIIM", "RIIIM", "RIIIM", "RRRRQ"]

with open("kano_respuestas.csv", encoding="utf-8") as f:
    filas = list(csv.DictReader(f))

salida = [["caracteristica", "A", "O", "M", "I", "R", "Q", "clase"]]
for n in range(1, 9):
    conteo = Counter(
        TABLA[ESCALA.index(r[f"C{n}_funcional"])][ESCALA.index(r[f"C{n}_disfuncional"])]
        for r in filas
    )
    maximo = max(conteo.values())
    clase = "/".join(c for c in "AOMIRQ" if conteo[c] == maximo)  # con / hay empate
    salida.append([f"C{n}"] + [conteo[c] for c in "AOMIRQ"] + [clase])

with open("kano_resultados.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerows(salida)
for fila in salida:
    print(*fila, sep="\t")
print("Participantes:", len(filas))
