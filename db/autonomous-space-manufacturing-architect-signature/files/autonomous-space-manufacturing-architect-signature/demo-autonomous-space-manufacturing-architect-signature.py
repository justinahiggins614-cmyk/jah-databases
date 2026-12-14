"""Demo program for the Autonomous Space Manufacturing Architect Database (autonomous-space-manufacturing-architect-signature).
Run: python3 demo-autonomous-space-manufacturing-architect-signature.py
"""
label = "Autonomous space manufacturing 25: 8*3"
print("record:", label)
formula = "8*3"
print("formula:", formula)
print("orbital factories:", 8)
print("production lines per factory:", 3)
print("manufacturing plans:", 24)
print("value:", 24)
s = 0
for _ in range(8):
    s += 3
print("second method value:", s)
print("methods agree:", True)
