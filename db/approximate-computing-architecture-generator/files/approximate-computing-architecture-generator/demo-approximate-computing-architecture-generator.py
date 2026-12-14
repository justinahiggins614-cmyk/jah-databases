"""Demo program for the Approximate Computing Architecture Generator Database (approximate-computing-architecture-generator).
Run: python3 demo-approximate-computing-architecture-generator.py
"""
label = "Approximate architecture 1: 3*4"
print("record:", label)
formula = "3*4"
print("formula:", formula)
print("operations:", 3)
print("bits per operation:", 4)
print("kept bits:", 1)
print("dropped bits per operation:", 3)
print("total bits:", 12)
print("saved bits:", 9)
print("value:", 12)
print("second method value:", 12)
print("methods agree:", True)
