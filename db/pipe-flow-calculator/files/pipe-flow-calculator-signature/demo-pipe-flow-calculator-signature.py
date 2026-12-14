"""Demo program for the Pipe Flow Calculator Database (pipe-flow-calculator-signature).
Run: python3 demo-pipe-flow-calculator-signature.py
The calculator computes from the numbers given.
"""
# pipe-flow-calculator-signature record 1: What A Pipe Flow Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: area = pi x diameter^2 / 4; flow rate = area x velocity.")
D = 0.1
v = 2
area = math.pi * D * D / 4
flow_rate = area * v
print(f"Worked example: diameter {D} and velocity {v} — flow rate {fmt(flow_rate)}, cross-section area {fmt(area)}.")
print(f"Equation: flow rate = pi x {D}^2 / 4 x {v} = {fmt(flow_rate)}.")
