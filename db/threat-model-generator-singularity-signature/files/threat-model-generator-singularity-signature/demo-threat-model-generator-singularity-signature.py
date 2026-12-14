"""Demo program for the Threat Model Generator Database (threat-model-generator-singularity-signature).
Run: python3 demo-threat-model-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 threats")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 threats: 46 rich threats and 54 plain threats; 0 on a server")
print("The generator reads 3 threats")

