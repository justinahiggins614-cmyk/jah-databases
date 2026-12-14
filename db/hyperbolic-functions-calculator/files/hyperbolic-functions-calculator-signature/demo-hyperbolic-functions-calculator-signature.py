"""Demo program for the Hyperbolic Functions Calculator Database (hyperbolic-functions-calculator-signature).
Run: python3 demo-hyperbolic-functions-calculator-signature.py
The calculator computes from the numbers given.
"""
# hyperbolic-functions-calculator-signature record 1: What A Hyperbolic Functions Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x = 1
sinh = math.sinh(x)
cosh = math.cosh(x)
tanh = math.tanh(x)
print(f"Worked example: value {x} — hyperbolic sine {fmt(sinh)}, hyperbolic cosine {fmt(cosh)}, hyperbolic tangent {fmt(tanh)}.")
print(f"Equation: hyperbolic sine = sinh({x}) = {fmt(sinh)}.")
