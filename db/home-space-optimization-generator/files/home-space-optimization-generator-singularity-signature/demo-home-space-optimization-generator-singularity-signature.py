"""Demo program for The Home Space Optimization Generator Singularity Database (Signature) (home-space-optimization-generator-singularity-signature).
Run: python3 demo-home-space-optimization-generator-singularity-signature.py
"""
names = ['living room', 'bedroom', 'study']
vals = [120, 90, 60]
print(f"The optimizer reads {len(names)} rooms: {names[0]}, {names[1]} and {names[2]}")
print(f"The rooms hold {sum(vals)} square feet in total")
print("Check: 3 rooms: 120, 90, 60; total 270; average 90; largest 120; share 44 percent; range 60")
