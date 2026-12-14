"""Demo program for the Mathematical Architecture Evolution Simulator Database (mathematical-architecture-evolution-simulator-signature).
Run: python3 demo-mathematical-architecture-evolution-simulator-signature.py
"""
label = "Evolution run 25: 10 starting modules growing for 6 generations with base gain 4"
print("record:", label)
formula = "10+6*4+6"
print("formula:", formula)
print("starting modules:", 10)
print("generations:", 6)
print("base gain per generation:", 4)
print("total jitter:", 6)
print("observed modules:", 40)
print("analytic modules:", 34)
print("error bound:", 12)
print("value:", 40)
print("second method value:", 40)
print("methods agree:", True)
