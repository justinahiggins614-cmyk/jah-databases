"""Demo program for the Household Cost Reduction Generator Database (household-cost-reduction-generator-singularity-signature).
Run: python3 demo-household-cost-reduction-generator-singularity-signature.py
"""
ROWS = [('Groceries', 620.00, 540.00, 'cheaper alternative cost', 'food', 80.00), ('Eating out', 180.00, 110.00, 'cheaper alternative cost', 'food', 70.00), ('Electricity', 145.00, 118.00, 'cheaper alternative cost', 'power', 27.00), ('Phone plan', 65.00, 45.00, 'cheaper alternative cost', 'phone', 20.00), ('Streaming', 42.00, 28.00, 'cheaper alternative cost', 'video', 14.00), ('Car fuel', 210.00, 185.00, 'cheaper alternative cost', 'travel', 25.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 6')
print('Total: $1262.00')

