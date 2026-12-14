"""Demo program for the Paint Calculator Database (paint-calculator-signature).
Run: python3 demo-paint-calculator-signature.py
The calculator computes from the numbers given.
"""
# paint-calculator-signature record 25: What A Paint Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _paca(i):
    area, coats, coverage = i["area"], i["coats"], i["coverage"]
    if coverage <= 0:
        return None, "Coverage must be greater than zero."
    litres = area * coats / coverage
    return {"litres": litres, "cans": math.ceil(litres / 5),
            "total_area": area * coats}, None
area = 60
coats = 2
coverage = 12
res, err = _paca({'area': area, 'coats': coats, 'coverage': coverage})
litres = res['litres']
cans = res['cans']
total_area = res['total_area']
print(f"Worked example: area {area} square metres, coats {coats}, coverage {coverage} square metres per litre — litres {fmt(litres)}, cans {fmt(cans)} five-litre cans, total area {fmt(total_area)} square metres.")
print(f"Equation: litres = {area} x {coats} over {coverage} = {fmt(litres)}.")
