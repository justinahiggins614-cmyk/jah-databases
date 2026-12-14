"""Demo program for the Battery Management Prototype Generator Database (battery-management-prototype-generator-singularity-signature).
Run: python3 demo-battery-management-prototype-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 cells")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 cells: 46 rich cells and 54 plain cells; 0 on a server")
print("The generator reads 3 cells")

