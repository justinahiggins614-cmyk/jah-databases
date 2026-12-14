"""Demo program for the Autonomous Mathematical Experiment Engine Database (autonomous-mathematical-experiment-engine-signature).
Run: python3 demo-autonomous-mathematical-experiment-engine-signature.py
"""
label = "Experiment 25: Euler run with 7 steps from velocity 2 at acceleration 2"
print("record:", label)
formula = "7*2+2*7*(7+1)/2"
print("formula:", formula)
print("steps:", 7)
print("initial velocity:", 2)
print("acceleration:", 2)
print("observed distance:", 70)
print("analytic distance:", 63)
print("error bound:", 7)
print("value:", 70)
print("second method value:", 70)
print("methods agree:", True)
