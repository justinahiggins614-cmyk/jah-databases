"""Demo program for the Mathematical Experiment Generator Database (mathematical-experiment-generator).
Run: python3 demo-mathematical-experiment-generator.py
"""
print("experiment:", "Monte Carlo estimate of pi")
print("formula:", "observed pi = 4 * inside / samples")
print("bound formula:", "1 / sqrt(samples)")
print("samples:", 1000)
print("inside quarter circle:", 798)
print("observed pi:", 3.192)
print("true pi:", 3.141592653589793)
print("error bound:", 0.03162277660168379)
print("note:", "experiment, not an exact claim")
