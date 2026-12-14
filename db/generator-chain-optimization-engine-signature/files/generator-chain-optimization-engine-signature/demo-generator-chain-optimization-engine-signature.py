"""Demo program for the Generator Chain Optimization Engine Database (generator-chain-optimization-engine-signature).
Run: python3 demo-generator-chain-optimization-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
links = 6
steps_per_link = 4
cost_per_step = 6
rounds = 2
total_operations = links * steps_per_link * cost_per_step * rounds
optimal_score = float("%.6g" % math.sqrt(total_operations))
error_bound = 0.5 * 10 ** (math.floor(math.log10(optimal_score)) - 5)
print("links:", links)
print("steps per link:", steps_per_link)
print("cost per step:", cost_per_step)
print("rounds:", rounds)
print("total operations:", total_operations)
print("optimal score:", _fmt(optimal_score))
print("error bound:", _fmt(error_bound))
