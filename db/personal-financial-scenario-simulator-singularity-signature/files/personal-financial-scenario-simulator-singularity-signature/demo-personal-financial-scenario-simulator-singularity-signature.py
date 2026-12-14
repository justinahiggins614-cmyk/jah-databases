"""Demo program for the Personal Financial Scenario Simulator Database (personal-financial-scenario-simulator-singularity-signature).
Run: python3 demo-personal-financial-scenario-simulator-singularity-signature.py
"""
ROWS = [('Steady saver', 46584.68, 300.00, 'saved a month', '5.0 percent a year for 10 years', 0.00), ('Higher return', 51925.44, 300.00, 'saved a month', '7.0 percent a year for 10 years', 0.00), ('Bigger monthly saving', 77641.14, 500.00, 'saved a month', '5.0 percent a year for 10 years', 0.00), ('Short horizon', 20401.82, 300.00, 'saved a month', '5.0 percent a year for 5 years', 0.00), ('Long horizon', 123310.10, 300.00, 'saved a month', '5.0 percent a year for 20 years', 0.00), ('No saving', 0.00, 0.00, 'saved a month', '5.0 percent a year for 10 years', 0.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 6')
print('Total: $319863.18')

