"""Demo program for the Cross-Reality Model Comparison Engine Database (cross-reality-model-comparison-engine-signature).
Run: python3 demo-cross-reality-model-comparison-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
dimensions_a = 4
constants_a = 9
dimensions_b = 2
constants_b = 2
laws_a = dimensions_a * constants_a
laws_b = dimensions_b * constants_b
law_difference = laws_a - laws_b
law_ratio = laws_a / laws_b
print("dimensions A:", dimensions_a)
print("constants A:", constants_a)
print("dimensions B:", dimensions_b)
print("constants B:", constants_b)
print("laws A:", laws_a)
print("laws B:", laws_b)
print("law difference:", law_difference)
print("law ratio:", _fmt(law_ratio))
