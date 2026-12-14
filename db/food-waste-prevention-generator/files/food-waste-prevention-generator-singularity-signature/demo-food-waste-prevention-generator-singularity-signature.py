"""Demo program for The Food Waste Prevention Generator Singularity Database (Signature) (food-waste-prevention-generator-singularity-signature).
Run: python3 demo-food-waste-prevention-generator-singularity-signature.py
"""
names = ['chicken', 'milk', 'carrots']
vals = [2, 4, 6]
print(f"The planner reads {len(names)} ingredients: {names[0]}, {names[1]} and {names[2]}")
print(f"The ingredients hold {sum(vals)} days left in total")
print("Check: 3 ingredients: 2, 4, 6; total 12; average 4; largest 6; share 50 percent; range 4")
