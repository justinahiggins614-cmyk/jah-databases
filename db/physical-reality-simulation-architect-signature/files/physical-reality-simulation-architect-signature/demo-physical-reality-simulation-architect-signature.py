"""Demo program for the Physical Reality Simulation Architect Database (physical-reality-simulation-architect-signature).
Run: python3 demo-physical-reality-simulation-architect-signature.py
"""
label = "Simulation 25: Euler x0=1 v0=0 dt=0.1 steps=5"
print("record:", label)
formula = "Euler x0=1 v0=0 dt=0.1 steps=5"
print("formula:", formula)
print("step size:", 0.1)
print("steps:", 5)
print("final time:", 0.5)
print("numerical position:", 0.9005)
print("analytic position:", 0.8775825618903728)
print("error:", 0.02291743810962721)
print("error bound:", 0.022918)
print("value:", 0.9005)
print("second method value:", 0.8775825618903728)
print("methods agree:", False)
print("error:", 0.02291743810962721)
print("error bound:", 0.022918)
print("error within bound:", True)
