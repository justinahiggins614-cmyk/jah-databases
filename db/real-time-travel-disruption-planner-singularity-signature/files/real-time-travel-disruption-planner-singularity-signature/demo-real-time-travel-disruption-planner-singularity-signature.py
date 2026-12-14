"""Demo program for the Real-Time Travel Disruption Planner Database (real-time-travel-disruption-planner-singularity-signature).
Run: python3 demo-real-time-travel-disruption-planner-singularity-signature.py
"""
hours = 3
options = 4
km = 42
checks = hours * options
cost = km * 2
print(f"{hours} hours of delay, {options} new options, {checks} checks in total, {km} km on the new route, ${cost} to reroute")
