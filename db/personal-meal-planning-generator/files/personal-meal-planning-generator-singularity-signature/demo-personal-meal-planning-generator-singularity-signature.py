"""Demo program for The Personal Meal Planning Generator Singularity Database (Signature) (personal-meal-planning-generator-singularity-signature).
Run: python3 demo-personal-meal-planning-generator-singularity-signature.py
"""
names = ['oatmeal breakfast', 'salad lunch', 'chicken dinner']
vals = [450, 600, 750]
print(f"The planner reads {len(names)} meals: {names[0]}, {names[1]} and {names[2]}")
print(f"The meals hold {sum(vals)} calories in total")
print("Check: 3 meals: 450, 600, 750; total 1800; average 600; largest 750; share 42 percent; range 300")
