"""Demo program for the Universal Generator Provenance Ledger Database (universal-generator-provenance-ledger-singularity-signature).
Run: python3 demo-universal-generator-provenance-ledger-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 entries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 entries: 46 rich entries and 54 plain entries; 0 on a server")
print("The generator reads 3 entries")

