"""Demo program for the Invoice Generator Database (invoice-generator-singularity-signature).
Run: python3 demo-invoice-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 invoices")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 invoices: 46 rich invoices and 54 plain invoices; 0 on a server")
print("The generator reads 3 invoices")

