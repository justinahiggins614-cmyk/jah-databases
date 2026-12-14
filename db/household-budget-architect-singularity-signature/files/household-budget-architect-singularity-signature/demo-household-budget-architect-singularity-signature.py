"""Demo program for the Household Budget Architect Database (household-budget-architect-singularity-signature).
Run: python3 demo-household-budget-architect-singularity-signature.py
"""
ROWS = [('Housing', 1250.00, 1250.00, 'planned amount a month', 'rent', 0.00), ('Food', 640.00, 600.00, 'planned amount a month', 'food', 40.00), ('Transport', 195.00, 220.00, 'planned amount a month', 'travel', 0.00), ('Utilities', 228.00, 210.00, 'planned amount a month', 'power and water', 18.00), ('Fun', 185.00, 150.00, 'planned amount a month', 'fun', 35.00), ('Saving', 350.00, 400.00, 'planned amount a month', 'saving', 0.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 6')
print('Total: $2848.00')

