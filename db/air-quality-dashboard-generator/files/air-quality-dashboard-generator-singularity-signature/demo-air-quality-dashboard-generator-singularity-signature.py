"""Demo program for the Air Quality Dashboard Generator Database (air-quality-dashboard-generator-singularity-signature).
Run: python3 demo-air-quality-dashboard-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 gauges")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 gauges: 46 rich gauges and 54 plain gauges; 0 on a server")
print("The generator reads 3 gauges")

