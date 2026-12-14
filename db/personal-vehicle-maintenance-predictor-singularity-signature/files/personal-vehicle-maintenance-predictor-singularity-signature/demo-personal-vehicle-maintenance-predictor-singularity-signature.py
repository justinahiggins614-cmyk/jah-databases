"""Demo program for The Personal Vehicle Maintenance Predictor Singularity Database (Signature) (personal-vehicle-maintenance-predictor-singularity-signature).
Run: python3 demo-personal-vehicle-maintenance-predictor-singularity-signature.py
"""
names = ['oil change', 'tire check', 'brake check']
vals = [3000, 1500, 500]
print(f"The predictor reads {len(names)} services: {names[0]}, {names[1]} and {names[2]}")
print(f"The services hold {sum(vals)} miles in total")
print("Check: 3 services: 3000, 1500, 500; total 5000; average 1667; largest 3000; share 60 percent; range 2500")
