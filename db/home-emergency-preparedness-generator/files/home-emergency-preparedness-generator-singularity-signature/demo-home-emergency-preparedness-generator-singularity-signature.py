"""Demo program for The Home Emergency Preparedness Generator Singularity Database (Signature) (home-emergency-preparedness-generator-singularity-signature).
Run: python3 demo-home-emergency-preparedness-generator-singularity-signature.py
"""
names = ['water', 'food', 'light']
vals = [12, 9, 6]
print(f"The planner reads {len(names)} supplies: {names[0]}, {names[1]} and {names[2]}")
print(f"The supplies hold {sum(vals)} days of supply in total")
print("Check: 3 supplies: 12, 9, 6; total 27; average 9; largest 12; share 44 percent; range 6")
