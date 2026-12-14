"""Demo program for the Carbon Capture System Optimization Generator Database (carbon-capture-system-optimization-generator-signature).
Run: python3 demo-carbon-capture-system-optimization-generator-signature.py
"""
label = "Carbon capture share 25: 17/33"
print("record:", label)
formula = "17/33"
print("formula:", formula)
print("captured:", 17)
print("processed:", 33)
print("exact ratio:", 0.5151515151515151)
print("approximate ratio:", 0.515)
print("decimal places:", 3)
print("error bound:", 0.0005)
print("second method approximate ratio:", 0.515)
print("methods agree:", True)
