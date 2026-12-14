"""Demo program for the Livestock Management Generator Database (livestock-management-generator-singularity-signature).
Run: python3 demo-livestock-management-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 herds")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 herds: 46 rich herds and 54 plain herds; 0 on a server")
print("The generator reads 3 herds")

