"""Demo program for the Root Calculator Database (root-calculator-signature).
Run: python3 demo-root-calculator-signature.py
"""
def nth_root(value, n):
    return -((-value) ** (1 / n)) if value < 0 else value ** (1 / n)
def show(v):
    return str(int(v)) if v == int(v) else repr(v)
value = 144
root = 2
raw = nth_root(value, root)
result = int(round(raw)) if abs(raw - round(raw)) < 1e-9 else raw
print(f"The square root of {show(value)} is {show(result)}")
print(f"Check: {show(result)} raised to {root} is {show(result ** root)}")

