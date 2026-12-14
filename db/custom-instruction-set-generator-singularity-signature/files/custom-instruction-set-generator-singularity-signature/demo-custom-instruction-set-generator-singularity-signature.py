"""Demo program for the Custom Instruction Set Generator Database (custom-instruction-set-generator-singularity-signature).
Run: python3 demo-custom-instruction-set-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 instruction sets")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 instruction sets: 46 rich instruction sets and 54 plain instruction sets; 0 on a server")
print("The generator reads 3 instruction sets")

