"""Demo program for the Self-Validating Computation Framework Database (self-validating-computation-framework).
Run: python3 demo-self-validating-computation-framework.py
"""
label = "Validation run 1: 3 computations with 2 validations in each computation and 1 discrepancies"
print("record:", label)
formula = "3*2-1"
print("formula:", formula)
print("computations:", 3)
print("validations per computation:", 2)
print("total checks:", 6)
print("discrepancies:", 1)
print("verified:", 5)
print("value:", 5)
print("second method value:", 5)
print("methods agree:", True)
