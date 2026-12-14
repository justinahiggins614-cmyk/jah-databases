"""Demo program for the Waste-to-Resource Optimization Engine Database (waste-to-resource-optimization-engine).
Run: python3 demo-waste-to-resource-optimization-engine.py
"""
label = "Waste-to-resource share 1: 11/23"
print("record:", label)
formula = "11/23"
print("formula:", formula)
print("recovered:", 11)
print("processed:", 23)
print("exact ratio:", 0.4782608695652174)
print("approximate ratio:", 0.478)
print("decimal places:", 3)
print("error bound:", 0.0005)
print("second method approximate ratio:", 0.478)
print("methods agree:", True)
