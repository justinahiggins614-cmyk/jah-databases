"""Demo program for the Cross-Model Reasoning Comparison Engine Database (cross-model-reasoning-comparison-engine-signature).
Run: python3 demo-cross-model-reasoning-comparison-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
tasks = 10
model_a_correct = 10
model_b_correct = 6
lead = model_a_correct - model_b_correct
print("tasks:", tasks)
print("model A correct:", model_a_correct)
print("model B correct:", model_b_correct)
print("lead:", lead)
print("model A common factor:", math.gcd(model_a_correct, tasks))
print("model A numerator:", model_a_correct // math.gcd(model_a_correct, tasks))
print("model A denominator:", tasks // math.gcd(model_a_correct, tasks))
print("model A decimal:", _fmt(model_a_correct / tasks))
print("model B common factor:", math.gcd(model_b_correct, tasks))
print("model B numerator:", model_b_correct // math.gcd(model_b_correct, tasks))
print("model B denominator:", tasks // math.gcd(model_b_correct, tasks))
print("model B decimal:", _fmt(model_b_correct / tasks))
