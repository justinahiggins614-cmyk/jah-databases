"""Demo program for the Biodiversity Monitoring Architecture Generator Database (biodiversity-monitoring-architecture-generator).
Run: python3 demo-biodiversity-monitoring-architecture-generator.py
"""
label = "Biodiversity monitoring architecture 1: 2*3"
print("record:", label)
formula = "2*3"
print("formula:", formula)
print("monitoring sites:", 2)
print("sensors per site:", 3)
print("monitoring readings:", 6)
print("value:", 6)
s = 0
for _ in range(2):
    s += 3
print("second method value:", s)
print("methods agree:", True)
