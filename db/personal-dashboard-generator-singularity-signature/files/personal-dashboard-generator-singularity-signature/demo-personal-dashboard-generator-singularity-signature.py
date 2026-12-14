"""Demo program for the Personal Dashboard Generator Database (personal-dashboard-generator-singularity-signature).
Run: python3 demo-personal-dashboard-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 dashboards")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 dashboards: 46 rich dashboards and 54 plain dashboards; 0 on a server")
print("The generator reads 3 dashboards")

