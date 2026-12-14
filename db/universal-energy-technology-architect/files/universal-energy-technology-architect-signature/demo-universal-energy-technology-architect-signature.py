"""Demo program for the Universal Energy Technology Architect Database (universal-energy-technology-architect-signature).
Run: python3 demo-universal-energy-technology-architect-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
from fractions import Fraction
sources = 3
power_per_source = 13
total_power = sources * power_per_source
efficiency_numerator = 3
efficiency_denominator = 5
converted = Fraction(total_power * efficiency_numerator, efficiency_denominator)
print("sources:", sources)
print("power per source:", power_per_source)
print("total power:", total_power)
print("efficiency numerator:", efficiency_numerator)
print("efficiency denominator:", efficiency_denominator)
print("converted numerator:", converted.numerator)
print("converted denominator:", converted.denominator)
print("converted decimal:", _fmt(total_power * efficiency_numerator / efficiency_denominator))
