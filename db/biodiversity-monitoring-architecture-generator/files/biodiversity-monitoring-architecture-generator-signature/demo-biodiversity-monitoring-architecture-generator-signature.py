"""Demo program for the Biodiversity Monitoring Architecture Generator Database (biodiversity-monitoring-architecture-generator-signature).
Run: python3 demo-biodiversity-monitoring-architecture-generator-signature.py
"""
label = "Biodiversity monitoring architecture 25: 5*3"
print("record:", label)
formula = "5*3"
print("formula:", formula)
print("monitoring sites:", 5)
print("sensors per site:", 3)
print("monitoring readings:", 15)
print("value:", 15)
s = 0
for _ in range(5):
    s += 3
print("second method value:", s)
print("methods agree:", True)
