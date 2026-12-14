"""Demo program for the Mathematical Experiment Generator Database (mathematical-experiment-generator-signature).
Run: python3 demo-mathematical-experiment-generator-signature.py
"""
print("experiment:", "Monte Carlo estimate of pi")
print("formula:", "observed pi = 4 * inside / samples")
print("bound formula:", "1 / sqrt(samples)")
print("samples:", 10000)
print("inside quarter circle:", 7863)
print("observed pi:", 3.1452)
print("true pi:", 3.141592653589793)
print("error bound:", 0.01)
print("note:", "experiment, not an exact claim")
