"""Demo program for the Urban Development Generator Database (urban-development-generator-singularity-signature).
Run: python3 demo-urban-development-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 districts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 districts: 46 rich districts and 54 plain districts; 0 on a server")
print("The generator reads 3 districts")

