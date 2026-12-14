"""Demo program for the AI Research Reproducibility Engine Database (ai-research-reproducibility-engine-signature).
Run: python3 demo-ai-research-reproducibility-engine-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
studies = 7
runs_per_study = 2
total_runs = studies * runs_per_study
failed_runs = 0
reproduced_runs = total_runs - failed_runs
import math
print("studies:", studies)
print("runs per study:", runs_per_study)
print("total runs:", total_runs)
print("failed runs:", failed_runs)
print("reproduced runs:", reproduced_runs)
print("reproduced numerator:", reproduced_runs // math.gcd(reproduced_runs, total_runs))
print("reproduced denominator:", total_runs // math.gcd(reproduced_runs, total_runs))
print("reproduced decimal:", _fmt(1.0))
