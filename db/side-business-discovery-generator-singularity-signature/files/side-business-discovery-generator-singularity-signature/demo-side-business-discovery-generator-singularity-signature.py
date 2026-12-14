"""Demo program for the Side Business Discovery Generator Database (side-business-discovery-generator-singularity-signature).
Run: python3 demo-side-business-discovery-generator-singularity-signature.py
"""
ROWS = [('Weekend lawn care', 970.67, 8.00, 'hours a week', '28.00 an hour', 720.67), ('Home baking', 780.00, 10.00, 'hours a week', '18.00 an hour', 600.00), ('Tutoring', 910.00, 6.00, 'hours a week', '35.00 an hour', 910.00), ('Pet sitting', 485.33, 7.00, 'hours a week', '16.00 an hour', 425.33), ('Handmade crafts online', 858.00, 9.00, 'hours a week', '22.00 an hour', 538.00), ('Bike repair', 780.00, 6.00, 'hours a week', '30.00 an hour', 380.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 6')
print('Total: $4784.00')

