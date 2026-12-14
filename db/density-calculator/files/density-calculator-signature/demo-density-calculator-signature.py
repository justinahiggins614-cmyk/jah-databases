"""Demo program for the Density Calculator Database (density-calculator-signature).
Run: python3 demo-density-calculator-signature.py
The calculator computes from the numbers given.
"""
# density-calculator-signature record 1: What A Density Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _dnsd(i):
    mass, volume = i["mass"], i["volume"]
    if volume <= 0:
        return None, "Volume must be greater than zero."
    density = mass / volume
    specific = 0 if density == 0 else 1.0 / density
    return {"density": density, "specific_volume": specific,
            "weight": mass / 1000 * 9.80665}, None
mass = 800
volume = 1000
res, err = _dnsd({'mass': mass, 'volume': volume})
density = res['density']
specific_volume = res['specific_volume']
weight = res['weight']
print(f"Worked example: mass {mass} grams, volume {volume} cubic centimetres — density {fmt(density)} grams per cubic centimetre, specific volume {fmt(specific_volume)} cubic centimetres per gram, weight {fmt(weight)} newtons.")
print(f"Equation: density = {mass} over {volume} = {fmt(density)}.")
