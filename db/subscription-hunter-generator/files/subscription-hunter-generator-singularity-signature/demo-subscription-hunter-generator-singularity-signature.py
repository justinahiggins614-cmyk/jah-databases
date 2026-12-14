"""Demo program for the Subscription Hunter Generator Database (subscription-hunter-generator-singularity-signature).
Run: python3 demo-subscription-hunter-generator-singularity-signature.py
"""
ROWS = [('Video streaming', 15.99, 41.00, 'days since last use', 'video', 15.99), ('Music streaming', 10.99, 6.00, 'days since last use', 'audio', 0.00), ('Cloud storage', 9.99, 2.00, 'days since last use', 'storage', 0.00), ('Fitness app', 12.99, 58.00, 'days since last use', 'health', 12.99), ('News reading', 8.99, 23.00, 'days since last use', 'reading', 0.00), ('Meal kit box', 59.99, 12.00, 'days since last use', 'food', 0.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 6')
print('Total: $118.94')

