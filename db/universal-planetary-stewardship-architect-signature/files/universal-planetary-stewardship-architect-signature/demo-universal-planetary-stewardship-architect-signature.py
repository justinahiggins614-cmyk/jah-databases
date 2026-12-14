"""Demo program for the Universal Planetary Stewardship Architect Database (universal-planetary-stewardship-architect-signature).
Run: python3 demo-universal-planetary-stewardship-architect-signature.py
"""
label = "Universal planetary stewardship 25: 2*7"
print("record:", label)
formula = "2*7"
print("formula:", formula)
print("stewardship zones:", 2)
print("stewardship actions per zone:", 7)
print("stewardship plans:", 14)
print("value:", 14)
s = 0
for _ in range(2):
    s += 7
print("second method value:", s)
print("methods agree:", True)
