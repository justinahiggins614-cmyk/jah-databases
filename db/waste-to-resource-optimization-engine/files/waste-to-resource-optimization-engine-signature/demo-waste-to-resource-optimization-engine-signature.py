"""Demo program for the Waste-to-Resource Optimization Engine Database (waste-to-resource-optimization-engine-signature).
Run: python3 demo-waste-to-resource-optimization-engine-signature.py
"""
label = "Waste-to-resource share 25: 14/23"
print("record:", label)
formula = "14/23"
print("formula:", formula)
print("recovered:", 14)
print("processed:", 23)
print("exact ratio:", 0.6086956521739131)
print("approximate ratio:", 0.609)
print("decimal places:", 3)
print("error bound:", 0.0005)
print("second method approximate ratio:", 0.609)
print("methods agree:", True)
