"""Demo program for the Public Health Dashboard Generator Database (public-health-dashboard-generator-singularity-signature).
Run: python3 demo-public-health-dashboard-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 panels")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 panels: 46 rich panels and 54 plain panels; 0 on a server")
print("The generator reads 3 panels")

