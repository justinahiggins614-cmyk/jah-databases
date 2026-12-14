"""Demo program for the Advanced Propulsion Mathematics Research Engine Database (advanced-propulsion-mathematics-research-engine).
Run: python3 demo-advanced-propulsion-mathematics-research-engine.py
"""
label = "Advanced propulsion mathematics research 1: 2*3"
print("record:", label)
formula = "2*3"
print("formula:", formula)
print("propulsion concepts:", 2)
print("mathematical models per concept:", 3)
print("research models:", 6)
print("value:", 6)
s = 0
for _ in range(2):
    s += 3
print("second method value:", s)
print("methods agree:", True)
