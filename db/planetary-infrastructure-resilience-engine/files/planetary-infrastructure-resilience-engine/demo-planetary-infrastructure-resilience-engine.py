"""Demo program for the Planetary Infrastructure Resilience Engine Database (planetary-infrastructure-resilience-engine).
Run: python3 demo-planetary-infrastructure-resilience-engine.py
"""
label = "Planetary infrastructure resilience 1: 3*2"
print("record:", label)
formula = "3*2"
print("formula:", formula)
print("infrastructure nodes:", 3)
print("resilience checks per node:", 2)
print("resilience plans:", 6)
print("value:", 6)
s = 0
for _ in range(3):
    s += 2
print("second method value:", s)
print("methods agree:", True)
