"""Demo program for the AI Architecture Benchmark Inventor Database (ai-architecture-benchmark-inventor-signature).
Run: python3 demo-ai-architecture-benchmark-inventor-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
import math
architectures = 7
benchmarks_per_architecture = 4
total_runs = architectures * benchmarks_per_architecture
points_per_run = 7
max_per_run = 10
total_score = total_runs * points_per_run
maximum_score = total_runs * max_per_run
print("architectures:", architectures)
print("benchmarks per architecture:", benchmarks_per_architecture)
print("total runs:", total_runs)
print("points per run:", points_per_run)
print("maximum points per run:", max_per_run)
print("total score:", total_score)
print("maximum score:", maximum_score)
print("common factor:", math.gcd(total_score, maximum_score))
print("score numerator:", total_score // math.gcd(total_score, maximum_score))
print("score denominator:", maximum_score // math.gcd(total_score, maximum_score))
print("score decimal:", _fmt(total_score / maximum_score))
