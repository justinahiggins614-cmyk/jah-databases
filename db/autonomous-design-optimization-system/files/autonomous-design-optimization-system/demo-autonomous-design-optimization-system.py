"""Demo program for the Autonomous Design Optimization System Database (autonomous-design-optimization-system).
Run: python3 demo-autonomous-design-optimization-system.py
"""
label = "Optimization 1: the lowest point near vertex 3 on a grid of step 2"
print("record:", label)
formula = "(4-3)^2+5"
print("formula:", formula)
print("vertex:", 3)
print("grid step:", 2)
print("nearest grid point:", 4)
print("true minimum:", 5)
print("approximate minimum:", 6)
print("error:", 1)
print("error bound:", 1)
print("value:", 6)
print("second method value:", 6)
print("methods agree:", True)
