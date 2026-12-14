"""Demo program for the System Health Dashboard Generator Database (system-health-dashboard-generator-singularity-signature).
Run: python3 demo-system-health-dashboard-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 panels")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 panels: 46 rich panels and 54 plain panels; 0 on a server")
print("The generator reads 3 panels")

