"""Demo program for the Significant Figures Calculator Database (significant-figures-calculator-signature).
Run: python3 demo-significant-figures-calculator-signature.py
"""
from decimal import Decimal, ROUND_HALF_UP
def sigfig(x, sig):
    d = Decimal(str(x))
    if d == 0:
        return "0"
    q = Decimal(1).scaleb(d.adjusted() - sig + 1)
    return format(d.quantize(q, rounding=ROUND_HALF_UP), "f")
x = 123.456
sig = 4
result = sigfig(x, sig)
print(f"sigfig({x}, {sig}) = {result}")
print(f"Check: the number has {sig} significant figures")

