"""Demo program for the Healthcare Analytics Generator Database (healthcare-analytics-generator-singularity-signature).
Run: python3 demo-healthcare-analytics-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 metrics")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 metrics: 46 rich metrics and 54 plain metrics; 0 on a server")
print("The generator reads 3 metrics")

