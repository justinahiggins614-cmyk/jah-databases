"""Demo program for The Travel Cost Minimizer Generator Database (travel-cost-minimizer-generator).
Run: python3 demo-travel-cost-minimizer-generator.py
"""
names = ['flight', 'bus', 'train']
vals = [180, 140, 95]
print(f"The minimizer reads {len(names)} options: {names[0]}, {names[1]} and {names[2]}")
print(f"The options hold {sum(vals)} dollars in total")
print("Check: 3 options: 180, 140, 95; total 415; average 138; largest 180; share 43 percent; range 85")
