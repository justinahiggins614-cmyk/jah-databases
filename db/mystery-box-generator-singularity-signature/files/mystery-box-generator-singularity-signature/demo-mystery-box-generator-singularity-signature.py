"""Demo program for the Mystery Box Generator Database (mystery-box-generator-singularity-signature).
Run: python3 demo-mystery-box-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 boxes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 boxes: 46 rich boxes and 54 plain boxes; 0 on a server")
print("The generator reads 3 boxes")

