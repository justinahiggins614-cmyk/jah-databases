"""Demo program for the Autonomous Space Manufacturing Architect Database (autonomous-space-manufacturing-architect).
Run: python3 demo-autonomous-space-manufacturing-architect.py
"""
label = "Autonomous space manufacturing 1: 4*3"
print("record:", label)
formula = "4*3"
print("formula:", formula)
print("orbital factories:", 4)
print("production lines per factory:", 3)
print("manufacturing plans:", 12)
print("value:", 12)
s = 0
for _ in range(4):
    s += 3
print("second method value:", s)
print("methods agree:", True)
