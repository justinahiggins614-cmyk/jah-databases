"""Demo program for the Home Repair Diagnosis Assistant Generator Database (home-repair-diagnosis-assistant-generator-singularity-signature).
Run: python3 demo-home-repair-diagnosis-assistant-generator-singularity-signature.py
"""
ROWS = [('Leaking tap', 12.00, 2.00, 'severity out of five', 'drip from the spout, worn washer, do it yourself', 0.00), ('No hot water', 180.00, 4.00, 'severity out of five', 'water stays cold, failed heating element, call a professional', 0.00), ('Flickering lights', 95.00, 5.00, 'severity out of five', 'lights flicker, loose wire, call a professional', 0.00), ('Running toilet', 18.00, 2.00, 'severity out of five', 'toilet keeps running, faulty flapper, do it yourself', 0.00), ('Damp patch on wall', 240.00, 4.00, 'severity out of five', 'damp patch on the wall, leaking pipe, call a professional', 0.00), ('Squeaking door', 0.00, 1.00, 'severity out of five', 'door squeaks, dry hinges, do it yourself', 0.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 6')
print('Total: $545.00')

