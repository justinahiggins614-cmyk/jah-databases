"""Demo program for The Home Maintenance Prediction Generator Singularity Database (Signature) (home-maintenance-prediction-generator-singularity-signature).
Run: python3 demo-home-maintenance-prediction-generator-singularity-signature.py
"""
names = ['furnace filter', 'water heater', 'roof']
vals = [30, 90, 180]
print(f"The predictor reads {len(names)} systems: {names[0]}, {names[1]} and {names[2]}")
print(f"The systems hold {sum(vals)} days left in total")
print("Check: 3 systems: 30, 90, 180; total 300; average 100; largest 180; share 60 percent; range 150")
