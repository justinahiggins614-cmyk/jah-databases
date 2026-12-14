"""Demo program for the Ring Size Converter Database (ring-size-converter-signature).
Run: python3 demo-ring-size-converter-signature.py
The calculator computes from the numbers given.
"""
# ring-size-converter-signature record 1: What A Ring Size Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _conv(i):
    value, factor, offset = i["value"], i["factor"], i["offset"]
    if factor <= 0:
        return None, "Factor must be greater than zero."
    converted = value * factor + offset
    return {"converted": converted, "inverse_factor": 1.0 / factor,
            "reverse_check": (converted - offset) / factor}, None
value = 7
factor = 2.55
offset = 36.6
res, err = _conv({'value': value, 'factor': factor, 'offset': offset})
converted = res['converted']
inverse_factor = res['inverse_factor']
reverse_check = res['reverse_check']
print(f"Worked example: value {value} with factor {factor} and offset {offset} — converted value {fmt(converted)}, inverse factor {fmt(inverse_factor)}, reverse check {fmt(reverse_check)}.")
print(f"Equation: converted = {value} x {factor} plus {offset} = {fmt(converted)}.")
