"""Demo program for the Apex Mathematical Reality Research Engine Database (apex-mathematical-reality-research-engine-signature).
Run: python3 demo-apex-mathematical-reality-research-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
dimensions = 3
constants = 7
candidate_laws = dimensions * constants
untested = 0
tested = candidate_laws - untested
coverage = tested / candidate_laws
print("dimensions:", dimensions)
print("constants:", constants)
print("candidate laws:", candidate_laws)
print("untested:", untested)
print("tested:", tested)
print("coverage:", _fmt(coverage))
