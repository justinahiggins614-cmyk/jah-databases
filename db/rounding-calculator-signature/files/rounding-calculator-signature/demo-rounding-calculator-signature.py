"""Demo program for the Rounding Calculator Database (rounding-calculator-signature).
Run: python3 demo-rounding-calculator-signature.py
"""
from decimal import Decimal, ROUND_HALF_UP
x = Decimal('3.14159')
places = 2
result = x.quantize(Decimal(1).scaleb(-places), rounding=ROUND_HALF_UP)
print(f"round(3.14159, {places}) = {result}")
print(f"Check: the rounded number has {places} places after the point")

