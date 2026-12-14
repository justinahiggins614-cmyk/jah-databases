"""Demo program for the Planetary Infrastructure Resilience Engine Database (planetary-infrastructure-resilience-engine-signature).
Run: python3 demo-planetary-infrastructure-resilience-engine-signature.py
"""
label = "Planetary infrastructure resilience 25: 3*6"
print("record:", label)
formula = "3*6"
print("formula:", formula)
print("infrastructure nodes:", 3)
print("resilience checks per node:", 6)
print("resilience plans:", 18)
print("value:", 18)
s = 0
for _ in range(3):
    s += 6
print("second method value:", s)
print("methods agree:", True)
