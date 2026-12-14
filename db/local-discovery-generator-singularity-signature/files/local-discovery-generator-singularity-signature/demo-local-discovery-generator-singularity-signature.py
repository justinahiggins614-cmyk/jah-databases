"""Demo program for The Local Discovery Generator Singularity Database (Signature) (local-discovery-generator-singularity-signature).
Run: python3 demo-local-discovery-generator-singularity-signature.py
"""
names = ['library', 'market', 'park']
vals = [5, 10, 15]
print(f"The guide reads {len(names)} places: {names[0]}, {names[1]} and {names[2]}")
print(f"The places hold {sum(vals)} minutes away in total")
print("Check: 3 places: 5, 10, 15; total 30; average 10; largest 15; share 50 percent; range 10")
