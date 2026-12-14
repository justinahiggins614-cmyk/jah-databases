"""Demo program for the Universal Bill Organizer Generator Database (universal-bill-organizer-generator-singularity-signature).
Run: python3 demo-universal-bill-organizer-generator-singularity-signature.py
"""
ROWS = [('Rent', 1250.00, 1.00, 'due day of the month', 'housing', 0.00), ('Electricity', 145.20, 5.00, 'due day of the month', 'power', 0.00), ('Water', 68.40, 9.00, 'due day of the month', 'water', 0.00), ('Internet', 59.99, 12.00, 'due day of the month', 'internet', 0.00), ('Phone', 65.00, 18.00, 'due day of the month', 'phone', 0.00), ('Insurance', 112.50, 22.00, 'due day of the month', 'insurance', 0.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 6')
print('Total: $1701.09')

