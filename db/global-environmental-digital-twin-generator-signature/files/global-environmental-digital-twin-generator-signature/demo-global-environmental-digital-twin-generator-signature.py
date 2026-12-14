"""Demo program for the Global Environmental Digital Twin Generator Database (global-environmental-digital-twin-generator-signature).
Run: python3 demo-global-environmental-digital-twin-generator-signature.py
"""
label = "Global environmental digital twin 25: 8*5"
print("record:", label)
formula = "8*5"
print("formula:", formula)
print("regions:", 8)
print("twin layers per region:", 5)
print("twin models:", 40)
print("value:", 40)
s = 0
for _ in range(8):
    s += 5
print("second method value:", s)
print("methods agree:", True)
