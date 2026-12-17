"""Votación y Spearman, a partir de respuestas originales y MoSCoW.
Desde datos: python calculos2.py
Si las respuestas no suman 100, la opción --normalizar permite únicamente
un análisis exploratorio, dejando los votos originales sin modificar.
"""
import argparse
import csv
import math
import re
from fractions import Fraction
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("--normalizar", action="store_true")
args = parser.parse_args()
base = Path(__file__).resolve().parent
with (base / "votacion_respuestas.csv").open(encoding="utf-8-sig") as f:
    filas = list(csv.DictReader(f))
if len(filas) < 3:
    raise SystemExit("Se requieren al menos tres respuestas.")
texto = (base.parent / "main.tex").read_text(encoding="utf-8")
tablas = re.findall(r"\\begin\{longtable\}.*?\\end\{longtable\}", texto, re.S)
moscow = dict(re.findall(r"^(R[FC]\d\d) &.*?& (Must|Should|Could|Won't) &", chr(10).join(tablas), re.M))
ids = sorted(moscow)
assert len(ids) == 20
valor = {"Must":4, "Should":3, "Could":2, "Won't":1}

def rangos(xs):
    return [Fraction(sum(o > v for o in xs)) + Fraction(sum(o == v for o in xs)+1,2) for v in xs]

puntos = dict.fromkeys(ids, Fraction(0))
crudos = dict.fromkeys(ids, Fraction(0))
control = []
for n, fila in enumerate(filas, 1):
    votos = {i: Fraction(fila[i]) for i in ids}
    total = sum(votos.values())
    if any(x<0 or x>100 for x in votos.values()) or total <= 0:
        raise SystemExit(f"Votante {n}: dato inválido.")
    if total != 100 and not args.normalizar:
        raise SystemExit(f"Votante {n}: total {total}, se requieren exactamente 100. No se emitieron nuevos resultados.")
    control.append([fila.get("participante", f"V{n}"), str(total), "Sí" if total==100 else "No",
                    "100" if args.normalizar else str(total)])
    for i, v in votos.items():
        crudos[i] += v
        puntos[i] += v*100/total if args.normalizar else v
a, b = rangos([valor[moscow[i]] for i in ids]), rangos([puntos[i] for i in ids])
ma, mb = sum(a)/len(a), sum(b)/len(b)
num = sum((x-ma)*(y-mb) for x,y in zip(a,b))
den = math.sqrt(float(sum((x-ma)**2 for x in a)*sum((y-mb)**2 for y in b)))
rho = float(num)/den if den else float("nan")
order = sorted(ids, key=lambda i: (-puntos[i],i))
fmt = lambda v: f"{float(v):.6f}"
with (base/"votacion_control.csv").open("w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["participante","total_original","cumple_100","total_analizado"])
    writer.writerows(control)
with (base/"votacion_resultados.csv").open("w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["requisito","puntos_originales","puntos_analizados","moscow","rango_moscow","rango_votacion"])
    for i in order:
        ix = ids.index(i)
        writer.writerow([i,fmt(crudos[i]),fmt(puntos[i]),moscow[i],fmt(a[ix]),fmt(b[ix])])
        print(i,fmt(puntos[i]),moscow[i],fmt(b[ix]))
(base/"spearman.txt").write_text(
    f"Participantes: {len(filas)}\nModo: {'normalización exploratoria' if args.normalizar else 'votos válidos'}\n"
    f"Total analizado: {sum(puntos.values())}\nSpearman rho: {rho:.8f}\n",encoding="utf-8")
print("Spearman rho:", f"{rho:.8f}")
