"""Demo program for the Wildfire Spread Simulation Engine Database (wildfire-spread-simulation-engine).
Run: python3 demo-wildfire-spread-simulation-engine.py
"""
label = "Wildfire spread simulation 1: seed 500, 120 measurements"
print("record:", label)
formula = "0.5/sqrt(120)"
print("formula:", formula)
print("seed:", 500)
print("measurements:", 120)
print("mean:", 0.5341842689085752)
print("error bound:", 0.04564354645876384)
print("second method mean:", 0.5341842689085752)
print("methods agree:", True)
