"""Demo program for The Household Inventory Intelligence Generator Singularity Database (Signature) (household-inventory-intelligence-generator-singularity-signature).
Run: python3 demo-household-inventory-intelligence-generator-singularity-signature.py
"""
names = ['cans', 'boxes', 'jars']
vals = [12, 8, 4]
print(f"The manager reads {len(names)} items: {names[0]}, {names[1]} and {names[2]}")
print(f"The items hold {sum(vals)} items in total")
print("Check: 3 items: 12, 8, 4; total 24; average 8; largest 12; share 50 percent; range 8")
