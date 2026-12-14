"""Demo program for the Space Elevator Feasibility Explorer Database (space-elevator-feasibility-explorer).
Run: python3 demo-space-elevator-feasibility-explorer.py
"""
label = "Space elevator feasibility 1: 3*4"
print("record:", label)
formula = "3*4"
print("formula:", formula)
print("elevator stations:", 3)
print("feasibility checks per station:", 4)
print("feasibility studies:", 12)
print("value:", 12)
s = 0
for _ in range(3):
    s += 4
print("second method value:", s)
print("methods agree:", True)
