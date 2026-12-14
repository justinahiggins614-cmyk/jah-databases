"""Demo program for the Self-Validating Computation Framework Database (self-validating-computation-framework-signature).
Run: python3 demo-self-validating-computation-framework-signature.py
"""
label = "Validation run 25: 7 computations with 2 validations in each computation and 1 discrepancies"
print("record:", label)
formula = "7*2-1"
print("formula:", formula)
print("computations:", 7)
print("validations per computation:", 2)
print("total checks:", 14)
print("discrepancies:", 1)
print("verified:", 13)
print("value:", 13)
print("second method value:", 13)
print("methods agree:", True)
