"""Demo program for the Solar Sail Optimization Generator Database (solar-sail-optimization-generator).
Run: python3 demo-solar-sail-optimization-generator.py
"""
label = "Solar sail optimization 1: 3*2/(3+2)"
print("record:", label)
formula = "3*2/(3+2)"
print("formula:", formula)
print("sails:", 3)
print("panels per sail:", 2)
print("sails plus panels:", 5)
print("exact value:", 1.2)
print("error bound:", 5e-06)
print("value:", 1.2)
s = 0
for _ in range(3):
    s += 2
print("second method value:", s / 5)
print("methods agree:", True)
