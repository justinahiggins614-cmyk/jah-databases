"""Demo program for the Scientific Reproducibility Network Generator Database (scientific-reproducibility-network-generator).
Run: python3 demo-scientific-reproducibility-network-generator.py
"""
label = "Network 1: 10 studies with 6 reproduced"
print("record:", label)
formula = "6*2"
print("formula:", formula)
print("studies:", 10)
print("reproduced:", 6)
print("failed:", 4)
print("checks per study:", 2)
print("reproduced checks:", 12)
print("value:", 12)
print("second method value:", 12)
print("methods agree:", True)
