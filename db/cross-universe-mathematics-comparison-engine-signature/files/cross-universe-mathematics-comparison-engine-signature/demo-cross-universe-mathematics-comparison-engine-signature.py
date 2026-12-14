"""Demo program for the Cross-Universe Mathematics Comparison Engine Database (cross-universe-mathematics-comparison-engine-signature).
Run: python3 demo-cross-universe-mathematics-comparison-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
dimensions_a = 3
dimensions_b = 6
coupling_a = 122
coupling_b = 88
dimension_difference = dimensions_a - dimensions_b
coupling_difference = coupling_a - coupling_b
coupling_ratio = coupling_a / coupling_b
print("dimensions A:", dimensions_a)
print("dimensions B:", dimensions_b)
print("dimension difference:", dimension_difference)
print("coupling A:", coupling_a)
print("coupling B:", coupling_b)
print("coupling difference:", coupling_difference)
print("coupling ratio:", _fmt(coupling_ratio))
