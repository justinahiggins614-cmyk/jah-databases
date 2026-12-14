"""Demo program for the Interplanetary Logistics Generator Database (interplanetary-logistics-generator-singularity-signature).
Run: python3 demo-interplanetary-logistics-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 shipments")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 shipments: 46 rich shipments and 54 plain shipments; 0 on a server")
print("The generator reads 3 shipments")

