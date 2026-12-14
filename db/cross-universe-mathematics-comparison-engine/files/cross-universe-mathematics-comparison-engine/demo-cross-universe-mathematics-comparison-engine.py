"""Demo program for the Cross-Universe Mathematics Comparison Engine Database (cross-universe-mathematics-comparison-engine).
Run: python3 demo-cross-universe-mathematics-comparison-engine.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
dimensions_a = 3
dimensions_b = 2
coupling_a = 50
coupling_b = 40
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
