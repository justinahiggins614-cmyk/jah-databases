"""Demo program for the Waste Management System Generator Database (waste-management-system-generator-singularity-signature).
Run: python3 demo-waste-management-system-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 bins")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 bins: 46 rich bins and 54 plain bins; 0 on a server")
print("The generator reads 3 bins")

