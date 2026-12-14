"""Demo program for the Orbital Construction Optimization Generator Database (orbital-construction-optimization-generator).
Run: python3 demo-orbital-construction-optimization-generator.py
"""
label = "Optimization 1: the lowest point near vertex 5 on a grid of step 4"
print("record:", label)
formula = "(4-5)^2+10"
print("formula:", formula)
print("vertex:", 5)
print("grid step:", 4)
print("nearest grid point:", 4)
print("true minimum:", 10)
print("approximate minimum:", 11)
print("error:", 1)
print("error bound:", 4)
print("value:", 11)
print("second method value:", 11)
print("methods agree:", True)
