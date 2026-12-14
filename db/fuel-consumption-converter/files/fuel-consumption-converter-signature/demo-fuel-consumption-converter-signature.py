"""Demo program for the Fuel Consumption Converter Database (fuel-consumption-converter-signature).
Run: python3 demo-fuel-consumption-converter-signature.py
The calculator computes from the numbers given.
"""
# fuel-consumption-converter-signature record 1: What A Fuel Consumption Converter Is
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
value = 30
factor = 1.20095
offset = 0
res, err = _conv({'value': value, 'factor': factor, 'offset': offset})
converted = res['converted']
inverse_factor = res['inverse_factor']
reverse_check = res['reverse_check']
print(f"Worked example: value {value} with factor {factor} and offset {offset} — converted value {fmt(converted)}, inverse factor {fmt(inverse_factor)}, reverse check {fmt(reverse_check)}.")
print(f"Equation: converted = {value} x {factor} plus {offset} = {fmt(converted)}.")
