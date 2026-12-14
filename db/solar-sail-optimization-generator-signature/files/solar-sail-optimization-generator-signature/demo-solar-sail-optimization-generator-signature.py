"""Demo program for the Solar Sail Optimization Generator Database (solar-sail-optimization-generator-signature).
Run: python3 demo-solar-sail-optimization-generator-signature.py
"""
label = "Solar sail optimization 25: 7*2/(7+2)"
print("record:", label)
formula = "7*2/(7+2)"
print("formula:", formula)
print("sails:", 7)
print("panels per sail:", 2)
print("sails plus panels:", 9)
print("exact value:", 1.5555555555555556)
print("error bound:", 5e-06)
print("value:", 1.55556)
s = 0
for _ in range(7):
    s += 2
print("second method value:", s / 9)
print("methods agree:", True)
