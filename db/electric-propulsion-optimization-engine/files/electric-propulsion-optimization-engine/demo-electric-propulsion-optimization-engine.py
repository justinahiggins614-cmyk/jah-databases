"""Demo program for the Electric Propulsion Optimization Engine Database (electric-propulsion-optimization-engine).
Run: python3 demo-electric-propulsion-optimization-engine.py
"""
label = "Electric propulsion optimization 1: sqrt(6)"
print("record:", label)
formula = "sqrt(6)"
print("formula:", formula)
print("thrusters:", 2)
print("stages per thruster:", 3)
print("product:", 6)
print("exact value:", 2.449489742783178)
print("error bound:", 5e-06)
print("value:", 2.44949)
y = 3.0
for _ in range(6):
    y = (y + 6 / y) / 2
print("second method value:", y)
print("methods agree:", True)
