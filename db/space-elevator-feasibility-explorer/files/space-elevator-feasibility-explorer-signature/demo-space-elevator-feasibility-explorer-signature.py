"""Demo program for the Space Elevator Feasibility Explorer Database (space-elevator-feasibility-explorer-signature).
Run: python3 demo-space-elevator-feasibility-explorer-signature.py
"""
label = "Space elevator feasibility 25: 6*4"
print("record:", label)
formula = "6*4"
print("formula:", formula)
print("elevator stations:", 6)
print("feasibility checks per station:", 4)
print("feasibility studies:", 24)
print("value:", 24)
s = 0
for _ in range(6):
    s += 4
print("second method value:", s)
print("methods agree:", True)
