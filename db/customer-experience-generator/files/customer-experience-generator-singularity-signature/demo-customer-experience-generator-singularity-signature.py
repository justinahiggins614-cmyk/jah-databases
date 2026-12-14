"""Demo program for the Customer Experience Generator Database (customer-experience-generator-singularity-signature).
Run: python3 demo-customer-experience-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 experiences")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 experiences: 46 rich experiences and 54 plain experiences; 0 on a server")
print("The generator reads 3 experiences")

