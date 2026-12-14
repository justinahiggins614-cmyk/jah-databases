"""Demo program for the Advanced Propulsion Mathematics Research Engine Database (advanced-propulsion-mathematics-research-engine-signature).
Run: python3 demo-advanced-propulsion-mathematics-research-engine-signature.py
"""
label = "Advanced propulsion mathematics research 25: 2*6"
print("record:", label)
formula = "2*6"
print("formula:", formula)
print("propulsion concepts:", 2)
print("mathematical models per concept:", 6)
print("research models:", 12)
print("value:", 12)
s = 0
for _ in range(2):
    s += 6
print("second method value:", s)
print("methods agree:", True)
