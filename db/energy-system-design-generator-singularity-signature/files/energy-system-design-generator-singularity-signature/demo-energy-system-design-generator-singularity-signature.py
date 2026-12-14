"""Demo program for the Energy System Design Generator Database (energy-system-design-generator-singularity-signature).
Run: python3 demo-energy-system-design-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 systems")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 systems: 46 rich systems and 54 plain systems; 0 on a server")
print("The generator reads 3 systems")

