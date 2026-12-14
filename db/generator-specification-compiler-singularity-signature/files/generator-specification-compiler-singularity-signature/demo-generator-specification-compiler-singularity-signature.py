"""Demo program for the Generator Specification Compiler Database (generator-specification-compiler-singularity-signature).
Run: python3 demo-generator-specification-compiler-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 specs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 specs: 46 rich specs and 54 plain specs; 0 on a server")
print("The generator reads 3 specs")

