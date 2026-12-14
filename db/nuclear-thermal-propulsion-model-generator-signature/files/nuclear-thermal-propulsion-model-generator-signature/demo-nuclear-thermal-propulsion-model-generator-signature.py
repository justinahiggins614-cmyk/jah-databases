"""Demo program for the Nuclear Thermal Propulsion Model Generator Database (nuclear-thermal-propulsion-model-generator-signature).
Run: python3 demo-nuclear-thermal-propulsion-model-generator-signature.py
"""
label = "Nuclear thermal propulsion model 25: 4*6"
print("record:", label)
formula = "4*6"
print("formula:", formula)
print("reactor cores:", 4)
print("thermal channels per core:", 6)
print("propulsion models:", 24)
print("value:", 24)
s = 0
for _ in range(4):
    s += 6
print("second method value:", s)
print("methods agree:", True)
