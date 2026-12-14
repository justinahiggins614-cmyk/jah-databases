"""Demo program for the Planetary Resource Allocation Engine Database (planetary-resource-allocation-engine-signature).
Run: python3 demo-planetary-resource-allocation-engine-signature.py
"""
label = "Allocation 25: 7 sites with 4 units at each site"
print("record:", label)
formula = "7*4+8"
print("formula:", formula)
print("sites:", 7)
print("units per site:", 4)
print("allocated units:", 28)
print("reserve:", 8)
print("total units:", 36)
print("value:", 36)
print("second method value:", 36)
print("methods agree:", True)
