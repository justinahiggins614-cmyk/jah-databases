"""Demo program for the Personal Inflation Impact Simulator Database (personal-inflation-impact-simulator-singularity-signature).
Run: python3 demo-personal-inflation-impact-simulator-singularity-signature.py
"""
ROWS = [('Loaf of bread', 3.50, 4.20, 'percent inflation a year', 'basket item', 0.80), ('Milk, one gallon', 4.20, 3.80, 'percent inflation a year', 'basket item', 0.86), ('Eggs, one dozen', 5.10, 6.50, 'percent inflation a year', 'basket item', 1.89), ('Coffee, one bag', 12.99, 5.00, 'percent inflation a year', 'basket item', 3.59), ('Chicken, one pound', 4.75, 3.10, 'percent inflation a year', 'basket item', 0.78), ('Butter, one block', 5.60, 4.90, 'percent inflation a year', 'basket item', 1.51)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 6')
print('Total: $36.14')

