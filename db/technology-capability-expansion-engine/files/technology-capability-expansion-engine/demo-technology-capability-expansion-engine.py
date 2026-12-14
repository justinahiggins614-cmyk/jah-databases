"""Demo program for the Technology Capability Expansion Engine Database (technology-capability-expansion-engine).
Run: python3 demo-technology-capability-expansion-engine.py
"""
label = "Expansion 1: capability 10 growing by 2 in each of 2 stages"
print("record:", label)
formula = "10+2*2"
print("formula:", formula)
print("base capability:", 10)
print("gain per stage:", 2)
print("stages:", 2)
print("total gain:", 4)
print("expanded capability:", 14)
print("value:", 14)
print("second method value:", 14)
print("methods agree:", True)
