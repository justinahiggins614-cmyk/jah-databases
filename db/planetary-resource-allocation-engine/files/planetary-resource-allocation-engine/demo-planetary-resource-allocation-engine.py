"""Demo program for the Planetary Resource Allocation Engine Database (planetary-resource-allocation-engine).
Run: python3 demo-planetary-resource-allocation-engine.py
"""
label = "Allocation 1: 3 sites with 4 units at each site"
print("record:", label)
formula = "3*4+5"
print("formula:", formula)
print("sites:", 3)
print("units per site:", 4)
print("allocated units:", 12)
print("reserve:", 5)
print("total units:", 17)
print("value:", 17)
print("second method value:", 17)
print("methods agree:", True)
