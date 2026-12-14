"""Demo program for the Price Intelligence Generator Database (price-intelligence-generator-singularity-signature).
Run: python3 demo-price-intelligence-generator-singularity-signature.py
"""
ROWS = [('Wireless headphones from Seller A', 89.99, 1.00, 'seller number', 'headphones', 0.00), ('Wireless headphones from Seller B', 74.50, 2.00, 'seller number', 'headphones', 0.00), ('Wireless headphones from Seller C', 79.00, 3.00, 'seller number', 'headphones', 0.00), ('Wireless headphones from Seller D', 69.99, 4.00, 'seller number', 'headphones', 20.00), ('Coffee maker from Seller A', 129.00, 1.00, 'seller number', 'coffee maker', 0.00), ('Coffee maker from Seller B', 99.99, 2.00, 'seller number', 'coffee maker', 29.01), ('Coffee maker from Seller C', 119.50, 3.00, 'seller number', 'coffee maker', 0.00), ('Running shoes from Seller A', 120.00, 1.00, 'seller number', 'running shoes', 0.00), ('Running shoes from Seller B', 95.00, 2.00, 'seller number', 'running shoes', 25.00), ('Running shoes from Seller C', 110.00, 3.00, 'seller number', 'running shoes', 0.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 10')
print('Total: $986.97')

