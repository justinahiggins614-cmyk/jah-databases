"""Demo program for the Information Conservation Model Explorer Database (information-conservation-model-explorer-signature).
Run: python3 demo-information-conservation-model-explorer-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
sources = 6
units_per_source = 10
total_input = sources * units_per_source
loss = 4
conserved = total_input - loss
print("sources:", sources)
print("units per source:", units_per_source)
print("total input:", total_input)
print("loss:", loss)
print("conserved:", conserved)
print("common factor:", math.gcd(conserved, total_input))
print("conserved numerator:", conserved // math.gcd(conserved, total_input))
print("conserved denominator:", total_input // math.gcd(conserved, total_input))
print("conserved decimal:", _fmt(conserved / total_input))
