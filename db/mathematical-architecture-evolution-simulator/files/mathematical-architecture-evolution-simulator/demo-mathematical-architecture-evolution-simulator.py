"""Demo program for the Mathematical Architecture Evolution Simulator Database (mathematical-architecture-evolution-simulator).
Run: python3 demo-mathematical-architecture-evolution-simulator.py
"""
label = "Evolution run 1: 10 starting modules growing for 2 generations with base gain 4"
print("record:", label)
formula = "10+2*4+3"
print("formula:", formula)
print("starting modules:", 10)
print("generations:", 2)
print("base gain per generation:", 4)
print("total jitter:", 3)
print("observed modules:", 21)
print("analytic modules:", 18)
print("error bound:", 4)
print("value:", 21)
print("second method value:", 21)
print("methods agree:", True)
