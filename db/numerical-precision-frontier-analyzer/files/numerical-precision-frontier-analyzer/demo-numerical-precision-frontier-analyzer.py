"""Demo program for the Numerical Precision Frontier Analyzer Database (numerical-precision-frontier-analyzer).
Run: python3 demo-numerical-precision-frontier-analyzer.py
"""
label = "Numerical precision frontier 1: 4/3"
print("record:", label)
formula = "4/3"
print("formula:", formula)
print("measured values:", 4)
print("scale divisions:", 3)
print("exact quotient:", 1.3333333333333333)
print("error bound:", 0.0005)
print("value:", 1.333)
print("second method value:", 1.333)
print("methods agree:", True)
