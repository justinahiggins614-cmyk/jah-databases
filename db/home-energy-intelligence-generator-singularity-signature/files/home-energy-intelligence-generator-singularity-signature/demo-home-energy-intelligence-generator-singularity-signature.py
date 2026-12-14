"""Demo program for the Home Energy Intelligence Generator Database (home-energy-intelligence-generator-singularity-signature).
Run: python3 demo-home-energy-intelligence-generator-singularity-signature.py
"""
ROWS = [('Fridge', 3.60, 150.00, 'watts', 'runs all day', 0.00), ('Washing machine', 0.50, 500.00, 'watts', 'one hour a day', 0.00), ('Dryer', 2.40, 3000.00, 'watts', 'less than one hour a day', 3.60), ('Television', 0.48, 120.00, 'watts', 'four hours a day', 0.00), ('Heater', 4.50, 1500.00, 'watts', 'three hours a day', 7.20), ('Lights', 0.30, 60.00, 'watts', 'five hours a day', 1.08), ('Water heater', 4.00, 2000.00, 'watts', 'two hours a day', 4.80), ('Laptop', 0.39, 65.00, 'watts', 'six hours a day', 0.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 8')
print('Total: 16.17 kilowatt-hours')

