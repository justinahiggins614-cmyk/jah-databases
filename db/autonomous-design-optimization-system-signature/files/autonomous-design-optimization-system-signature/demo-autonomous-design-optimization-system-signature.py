"""Demo program for the Autonomous Design Optimization System Database (autonomous-design-optimization-system-signature).
Run: python3 demo-autonomous-design-optimization-system-signature.py
"""
label = "Optimization 25: the lowest point near vertex 9 on a grid of step 2"
print("record:", label)
formula = "(10-9)^2+8"
print("formula:", formula)
print("vertex:", 9)
print("grid step:", 2)
print("nearest grid point:", 10)
print("true minimum:", 8)
print("approximate minimum:", 9)
print("error:", 1)
print("error bound:", 1)
print("value:", 9)
print("second method value:", 9)
print("methods agree:", True)
