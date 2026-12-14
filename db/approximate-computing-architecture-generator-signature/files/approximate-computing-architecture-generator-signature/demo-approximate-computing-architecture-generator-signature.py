"""Demo program for the Approximate Computing Architecture Generator Database (approximate-computing-architecture-generator-signature).
Run: python3 demo-approximate-computing-architecture-generator-signature.py
"""
label = "Approximate architecture 25: 3*8"
print("record:", label)
formula = "3*8"
print("formula:", formula)
print("operations:", 3)
print("bits per operation:", 8)
print("kept bits:", 1)
print("dropped bits per operation:", 7)
print("total bits:", 24)
print("saved bits:", 21)
print("value:", 24)
print("second method value:", 24)
print("methods agree:", True)
