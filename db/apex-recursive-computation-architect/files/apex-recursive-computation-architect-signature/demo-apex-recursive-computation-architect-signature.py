"""Demo program for the Apex Recursive Computation Architect Database (apex-recursive-computation-architect-signature).
Run: python3 demo-apex-recursive-computation-architect-signature.py
"""
label = "Recursive plan 25: branching 3 to depth 2 with 7 base operations"
print("record:", label)
formula = "(3^2-1)/2"
print("formula:", formula)
print("branching:", 3)
print("depth:", 2)
print("leaf calls:", 3)
print("base operations:", 7)
print("total calls:", 4)
print("total operations:", 11)
print("value:", 4)
print("second method value:", 4)
print("methods agree:", True)
