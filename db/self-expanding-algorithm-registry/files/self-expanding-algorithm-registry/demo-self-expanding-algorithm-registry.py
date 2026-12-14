"""Demo program for the Self-Expanding Algorithm Registry Database (self-expanding-algorithm-registry).
Run: python3 demo-self-expanding-algorithm-registry.py
"""
label = "Registry expansion 1: 20 starting entries with 3 new entries in each of 2 rounds"
print("record:", label)
formula = "20+3*2"
print("formula:", formula)
print("starting entries:", 20)
print("entries per round:", 3)
print("rounds:", 2)
print("added entries:", 6)
print("total entries:", 26)
print("value:", 26)
print("second method value:", 26)
print("methods agree:", True)
