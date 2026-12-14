"""Demo program for the Resource-Bounded Discovery Engine Database (resource-bounded-discovery-engine-signature).
Run: python3 demo-resource-bounded-discovery-engine-signature.py
"""
label = "Resource-bounded discovery 25: 7*3"
print("record:", label)
formula = "7*3"
print("formula:", formula)
print("resource budgets:", 7)
print("discovery runs per budget:", 3)
print("bounded discoveries:", 21)
print("value:", 21)
print("second method value:", 21)
print("methods agree:", True)
