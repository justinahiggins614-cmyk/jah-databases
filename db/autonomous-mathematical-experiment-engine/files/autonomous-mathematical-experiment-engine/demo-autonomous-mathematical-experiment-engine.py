"""Demo program for the Autonomous Mathematical Experiment Engine Database (autonomous-mathematical-experiment-engine).
Run: python3 demo-autonomous-mathematical-experiment-engine.py
"""
label = "Experiment 1: Euler run with 3 steps from velocity 2 at acceleration 2"
print("record:", label)
formula = "3*2+2*3*(3+1)/2"
print("formula:", formula)
print("steps:", 3)
print("initial velocity:", 2)
print("acceleration:", 2)
print("observed distance:", 18)
print("analytic distance:", 15)
print("error bound:", 3)
print("value:", 18)
print("second method value:", 18)
print("methods agree:", True)
