"""Demo program for the Plc Configuration Generator Database (plc-configuration-generator-singularity-signature).
Run: python3 demo-plc-configuration-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 configurations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 configurations: 46 rich configurations and 54 plain configurations; 0 on a server")
print("The generator reads 3 configurations")

