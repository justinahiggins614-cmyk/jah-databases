"""Demo program for the Cnc Program Generator Database (cnc-program-generator-singularity-signature).
Run: python3 demo-cnc-program-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 programs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 programs: 46 rich programs and 54 plain programs; 0 on a server")
print("The generator reads 3 programs")

