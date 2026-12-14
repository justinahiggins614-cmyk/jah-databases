"""Demo program for the Smart Home Architect Generator Database (smart-home-architect-generator-singularity-signature).
Run: python3 demo-smart-home-architect-generator-singularity-signature.py
"""
ROWS = [('Living room', 420.00, 6.00, 'devices in the room', '85 watts', 0.00), ('Kitchen', 310.00, 4.00, 'devices in the room', '120 watts', 0.00), ('Bedroom', 265.00, 5.00, 'devices in the room', '60 watts', 0.00), ('Bathroom', 140.00, 2.00, 'devices in the room', '25 watts', 0.00), ('Hallway', 95.00, 3.00, 'devices in the room', '18 watts', 0.00), ('Office', 350.00, 5.00, 'devices in the room', '95 watts', 0.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 6')
print('Total: $1580.00')

