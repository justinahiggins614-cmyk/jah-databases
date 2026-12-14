"""Demo program for the Self-Improving Numerical Methods Laboratory Database (self-improving-numerical-methods-laboratory-signature).
Run: python3 demo-self-improving-numerical-methods-laboratory-signature.py
"""
label = "Refinement 25: true value 13 with initial error 512 halved 1 times"
print("record:", label)
formula = "13+256"
print("formula:", formula)
print("true value:", 13)
print("initial error:", 512)
print("refinement rounds:", 1)
print("final error:", 256)
print("observed value:", 269)
print("analytic value:", 13)
print("error bound:", 256)
print("value:", 269)
print("second method value:", 269)
print("methods agree:", True)
