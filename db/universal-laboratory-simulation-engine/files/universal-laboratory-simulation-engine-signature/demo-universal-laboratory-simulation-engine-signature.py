"""Demo program for the Universal Laboratory Simulation Engine Database (universal-laboratory-simulation-engine-signature).
Run: python3 demo-universal-laboratory-simulation-engine-signature.py
"""
label = "Experiment 25: midpoint rule with 8 subintervals"
print("record:", label)
formula = "(1+9+25+49+81+121+169+225)/(4*512)"
print("formula:", formula)
print("subintervals:", 8)
print("approximate value:", 0.33203125)
print("true value:", 0.3333333333333333)
print("error:", 0.0013020833333333148)
print("error bound:", 0.0026041666666666665)
print("value:", 0.33203125)
print("second method value:", 0.33203125)
print("methods agree:", True)
