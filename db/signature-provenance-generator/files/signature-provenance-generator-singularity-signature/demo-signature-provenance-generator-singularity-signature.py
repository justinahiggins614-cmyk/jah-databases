"""Demo program for the Signature Provenance Generator Database (signature-provenance-generator-singularity-signature).
Run: python3 demo-signature-provenance-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 provenances")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 provenances: 46 rich provenances and 54 plain provenances; 0 on a server")
print("The generator reads 3 provenances")

