"""Demo program for the Binary Encoding Generator Database (binary-encoding-generator-singularity-signature).
Run: python3 demo-binary-encoding-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 encodings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 encodings: 46 rich encodings and 54 plain encodings; 0 on a server")
print("The generator reads 3 encodings")

