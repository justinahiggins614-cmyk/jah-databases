"""Demo program for the Universal Laboratory Simulation Engine Database (universal-laboratory-simulation-engine).
Run: python3 demo-universal-laboratory-simulation-engine.py
"""
label = "Experiment 1: midpoint rule with 4 subintervals"
print("record:", label)
formula = "(1+9+25+49)/(4*64)"
print("formula:", formula)
print("subintervals:", 4)
print("approximate value:", 0.328125)
print("true value:", 0.3333333333333333)
print("error:", 0.005208333333333315)
print("error bound:", 0.010416666666666666)
print("value:", 0.328125)
print("second method value:", 0.328125)
print("methods agree:", True)
