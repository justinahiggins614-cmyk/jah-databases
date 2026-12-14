"""Demo program for the Personal Purchasing Intelligence Generator Database (personal-purchasing-intelligence-generator-singularity-signature).
Run: python3 demo-personal-purchasing-intelligence-generator-singularity-signature.py
"""
ROWS = [('New laptop', 899.00, 9.00, 'need score out of ten', 'laptop now', 0.00), ('Refurbished laptop', 649.00, 9.00, 'need score out of ten', 'laptop now', 0.00), ('Tablet', 449.00, 6.00, 'need score out of ten', 'tablet in two months', 0.00), ('Second-hand laptop', 320.00, 7.00, 'need score out of ten', 'laptop now', 579.00), ('New tablet', 379.00, 6.00, 'need score out of ten', 'tablet in two months', 0.00), ('Borrow a laptop', 0.00, 5.00, 'need score out of ten', 'laptop now', 899.00)]  # (name, amount, aux, aux_label, note, saving)
AMOUNTS = [r[1] for r in ROWS]
print('Rows: 6')
print('Total: $2696.00')

