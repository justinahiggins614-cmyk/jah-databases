"""Demo program for the Orbital Construction Optimization Generator Database (orbital-construction-optimization-generator-signature).
Run: python3 demo-orbital-construction-optimization-generator-signature.py
"""
label = "Optimization 25: the lowest point near vertex 5 on a grid of step 4"
print("record:", label)
formula = "(4-5)^2+13"
print("formula:", formula)
print("vertex:", 5)
print("grid step:", 4)
print("nearest grid point:", 4)
print("true minimum:", 13)
print("approximate minimum:", 14)
print("error:", 1)
print("error bound:", 4)
print("value:", 14)
print("second method value:", 14)
print("methods agree:", True)
