"""Demo program for the Fractal Geometry Calculator Database (fractal-geometry-calculator-signature).
Run: python3 demo-fractal-geometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# fractal-geometry-calculator-signature record 1: What A Fractal Geometry Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
L = 9
n = 2
segments = 4 ** int(n)
total_length = L * (4 / 3) ** int(n)
segment_length = L / (3 ** int(n))
fractal_dimension = math.log(4) / math.log(3)
print(f"Worked example: Koch curve of starting length {L} after {n} iterations — segments {fmt(segments)}, total length {fmt(total_length)}, segment length {fmt(segment_length)}, fractal dimension {fmt(fractal_dimension)}.")
print(f"Equation: segments = 4 to the power of {n} = {fmt(segments)}.")
