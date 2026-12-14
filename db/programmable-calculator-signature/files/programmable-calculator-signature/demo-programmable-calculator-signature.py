"""Demo program for the Programmable Calculator Database (programmable-calculator-signature).
Run: python3 demo-programmable-calculator-signature.py
"""
expression = '2+2'
import re
def ev(s):
    s = s.replace('^', '**')
    if re.search(r'[^0-9.\+\-\*/\(\) ]', s):
        raise ValueError('bad character')
    return eval(s, {'__builtins__': {}}, {})
def fmt(v):
    import math
    r = math.floor(v * 1000000 + 0.5) / 1000000
    if r == 0: r = 0
    if r == int(r): return str(int(r))
    return f"{r:.6f}".rstrip("0").rstrip(".")
result = ev(expression)
print(f"{expression} = {fmt(result)}")

