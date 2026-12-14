"""Demo program for the Space Traffic Management Generator Database (space-traffic-management-generator-singularity-signature).
Run: python3 demo-space-traffic-management-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 orbits")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 orbits: 46 rich orbits and 54 plain orbits; 0 on a server")
print("The generator reads 3 orbits")

