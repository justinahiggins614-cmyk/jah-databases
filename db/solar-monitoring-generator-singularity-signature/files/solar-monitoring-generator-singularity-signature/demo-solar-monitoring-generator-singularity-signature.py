"""Demo program for the Solar Monitoring Generator Database (solar-monitoring-generator-singularity-signature).
Run: python3 demo-solar-monitoring-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 readings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 readings: 46 rich readings and 54 plain readings; 0 on a server")
print("The generator reads 3 readings")

