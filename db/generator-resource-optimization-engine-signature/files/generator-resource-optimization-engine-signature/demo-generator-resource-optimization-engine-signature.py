"""Demo program for the Generator Resource Optimization Engine Database (generator-resource-optimization-engine-signature).
Run: python3 demo-generator-resource-optimization-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
tasks = 8
units_per_task = 3
cost_per_unit = 6
total_demand = tasks * units_per_task * cost_per_unit
pools = 2
share_per_pool = float("%.6g" % (total_demand / pools))
error_bound = 0.5 * 10 ** (math.floor(math.log10(share_per_pool)) - 5)
print("tasks:", tasks)
print("units per task:", units_per_task)
print("cost per unit:", cost_per_unit)
print("total demand:", total_demand)
print("pools:", pools)
print("share per pool:", _fmt(share_per_pool))
print("error bound:", _fmt(error_bound))
