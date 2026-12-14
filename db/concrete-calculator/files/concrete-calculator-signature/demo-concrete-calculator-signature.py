"""Demo program for the Concrete Calculator Database (concrete-calculator-signature).
Run: python3 demo-concrete-calculator-signature.py
The calculator computes from the numbers given.
"""
# concrete-calculator-signature record 1: What A Concrete Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _cncr(i):
    length, width, depth = i["length"], i["width"], i["depth"]
    volume = length * width * depth
    return {"volume": volume, "bags": volume * 60,
            "area": length * width}, None
length = 5
width = 3
depth = 0.1
res, err = _cncr({'length': length, 'width': width, 'depth': depth})
volume = res['volume']
bags = res['bags']
area = res['area']
print(f"Worked example: length {length} metres, width {width} metres, depth {depth} metres — volume {fmt(volume)} cubic metres, bags {fmt(bags)} forty-kilogram bags, area {fmt(area)} square metres.")
print(f"Equation: volume = {length} x {width} x {depth} = {fmt(volume)}.")
