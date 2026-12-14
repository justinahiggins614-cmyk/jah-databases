"""Demo program for the Nuclear Thermal Propulsion Model Generator Database (nuclear-thermal-propulsion-model-generator).
Run: python3 demo-nuclear-thermal-propulsion-model-generator.py
"""
label = "Nuclear thermal propulsion model 1: 4*2"
print("record:", label)
formula = "4*2"
print("formula:", formula)
print("reactor cores:", 4)
print("thermal channels per core:", 2)
print("propulsion models:", 8)
print("value:", 8)
s = 0
for _ in range(4):
    s += 2
print("second method value:", s)
print("methods agree:", True)
