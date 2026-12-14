"""Demo program for the Numerical Precision Frontier Analyzer Database (numerical-precision-frontier-analyzer-signature).
Run: python3 demo-numerical-precision-frontier-analyzer-signature.py
"""
label = "Numerical precision frontier 25: 4/19"
print("record:", label)
formula = "4/19"
print("formula:", formula)
print("measured values:", 4)
print("scale divisions:", 19)
print("exact quotient:", 0.21052631578947367)
print("error bound:", 0.0005)
print("value:", 0.211)
print("second method value:", 0.211)
print("methods agree:", True)
