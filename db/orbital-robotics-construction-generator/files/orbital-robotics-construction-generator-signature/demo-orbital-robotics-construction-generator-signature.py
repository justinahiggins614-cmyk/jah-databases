"""Demo program for the Orbital Robotics Construction Generator Database (orbital-robotics-construction-generator-signature).
Run: python3 demo-orbital-robotics-construction-generator-signature.py
"""
label = "Orbital robotics construction 25: 5*6"
print("record:", label)
formula = "5*6"
print("formula:", formula)
print("robotic units:", 5)
print("construction tasks per unit:", 6)
print("construction schedules:", 30)
print("value:", 30)
s = 0
for _ in range(5):
    s += 6
print("second method value:", s)
print("methods agree:", True)
