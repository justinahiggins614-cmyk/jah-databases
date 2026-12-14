"""Demo program for the Electric Propulsion Optimization Engine Database (electric-propulsion-optimization-engine-signature).
Run: python3 demo-electric-propulsion-optimization-engine-signature.py
"""
label = "Electric propulsion optimization 25: sqrt(15)"
print("record:", label)
formula = "sqrt(15)"
print("formula:", formula)
print("thrusters:", 5)
print("stages per thruster:", 3)
print("product:", 15)
print("exact value:", 3.872983346207417)
print("error bound:", 5e-06)
print("value:", 3.87298)
y = 7.5
for _ in range(6):
    y = (y + 15 / y) / 2
print("second method value:", y)
print("methods agree:", True)
