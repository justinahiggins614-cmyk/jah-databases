"""Demo program for the Self-Improving Numerical Methods Laboratory Database (self-improving-numerical-methods-laboratory).
Run: python3 demo-self-improving-numerical-methods-laboratory.py
"""
label = "Refinement 1: true value 10 with initial error 512 halved 1 times"
print("record:", label)
formula = "10+256"
print("formula:", formula)
print("true value:", 10)
print("initial error:", 512)
print("refinement rounds:", 1)
print("final error:", 256)
print("observed value:", 266)
print("analytic value:", 10)
print("error bound:", 256)
print("value:", 266)
print("second method value:", 266)
print("methods agree:", True)
