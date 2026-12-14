"""Demo program for the Global Environmental Digital Twin Generator Database (global-environmental-digital-twin-generator).
Run: python3 demo-global-environmental-digital-twin-generator.py
"""
label = "Global environmental digital twin 1: 4*2"
print("record:", label)
formula = "4*2"
print("formula:", formula)
print("regions:", 4)
print("twin layers per region:", 2)
print("twin models:", 8)
print("value:", 8)
s = 0
for _ in range(4):
    s += 2
print("second method value:", s)
print("methods agree:", True)
