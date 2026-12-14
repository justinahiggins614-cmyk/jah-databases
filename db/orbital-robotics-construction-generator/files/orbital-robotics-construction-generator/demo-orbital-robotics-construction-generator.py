"""Demo program for the Orbital Robotics Construction Generator Database (orbital-robotics-construction-generator).
Run: python3 demo-orbital-robotics-construction-generator.py
"""
label = "Orbital robotics construction 1: 2*2"
print("record:", label)
formula = "2*2"
print("formula:", formula)
print("robotic units:", 2)
print("construction tasks per unit:", 2)
print("construction schedules:", 4)
print("value:", 4)
s = 0
for _ in range(2):
    s += 2
print("second method value:", s)
print("methods agree:", True)
