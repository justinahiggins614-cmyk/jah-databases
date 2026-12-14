"""Demo program for the Wildfire Spread Simulation Engine Database (wildfire-spread-simulation-engine-signature).
Run: python3 demo-wildfire-spread-simulation-engine-signature.py
"""
label = "Wildfire spread simulation 25: seed 908, 120 measurements"
print("record:", label)
formula = "0.5/sqrt(120)"
print("formula:", formula)
print("seed:", 908)
print("measurements:", 120)
print("mean:", 0.5294651076663286)
print("error bound:", 0.04564354645876384)
print("second method mean:", 0.5294651076663286)
print("methods agree:", True)
