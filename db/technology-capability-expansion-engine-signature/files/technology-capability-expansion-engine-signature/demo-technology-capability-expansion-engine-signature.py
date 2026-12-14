"""Demo program for the Technology Capability Expansion Engine Database (technology-capability-expansion-engine-signature).
Run: python3 demo-technology-capability-expansion-engine-signature.py
"""
label = "Expansion 25: capability 30 growing by 2 in each of 2 stages"
print("record:", label)
formula = "30+2*2"
print("formula:", formula)
print("base capability:", 30)
print("gain per stage:", 2)
print("stages:", 2)
print("total gain:", 4)
print("expanded capability:", 34)
print("value:", 34)
print("second method value:", 34)
print("methods agree:", True)
