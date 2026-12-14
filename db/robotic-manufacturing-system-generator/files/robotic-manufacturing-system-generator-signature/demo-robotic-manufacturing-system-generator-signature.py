"""Demo program for the Robotic Manufacturing System Generator Database (robotic-manufacturing-system-generator-signature).
Run: python3 demo-robotic-manufacturing-system-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
from fractions import Fraction
machines = 5
units_per_cycle = 5
cycles = 7
total_units = machines * units_per_cycle * cycles
defective_units = 6
good_units = total_units - defective_units
good_fraction = Fraction(good_units, total_units)
print("machines:", machines)
print("units per cycle:", units_per_cycle)
print("cycles:", cycles)
print("total units:", total_units)
print("defective units:", defective_units)
print("good units:", good_units)
print("common factor:", math.gcd(good_units, total_units))
print("good numerator:", good_fraction.numerator)
print("good denominator:", good_fraction.denominator)
print("good decimal:", _fmt(good_units / total_units))
