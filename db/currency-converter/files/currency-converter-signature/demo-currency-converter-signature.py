"""Demo program for the Currency Converter Database (currency-converter-signature).
Run: python3 demo-currency-converter-signature.py
The calculator computes from the numbers given.
"""
# currency-converter-signature record 25: What A Currency Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _curr(i):
    amount, rate = i["amount"], i["rate"]
    if rate <= 0:
        return None, "Demo rate must be greater than zero."
    return {"converted": amount * rate, "inverse": 1.0 / rate}, None
amount = 100
rate = 0.85
res, err = _curr({'amount': amount, 'rate': rate})
converted = res['converted']
inverse = res['inverse']
print(f"Worked example: amount {amount} at demo rate {rate} — converted amount {fmt(converted)} units, inverse rate {fmt(inverse)}.")
print(f"Equation: converted = {amount} x {rate} = {fmt(converted)}.")
