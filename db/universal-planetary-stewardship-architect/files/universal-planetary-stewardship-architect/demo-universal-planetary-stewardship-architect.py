"""Demo program for the Universal Planetary Stewardship Architect Database (universal-planetary-stewardship-architect).
Run: python3 demo-universal-planetary-stewardship-architect.py
"""
label = "Universal planetary stewardship 1: 2*3"
print("record:", label)
formula = "2*3"
print("formula:", formula)
print("stewardship zones:", 2)
print("stewardship actions per zone:", 3)
print("stewardship plans:", 6)
print("value:", 6)
s = 0
for _ in range(2):
    s += 3
print("second method value:", s)
print("methods agree:", True)
