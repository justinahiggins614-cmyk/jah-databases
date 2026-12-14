"""Demo program for the Threat Model Generator Database (threat-model-generator-signature).
Run: python3 demo-threat-model-generator-signature.py
"""
units = [1518, 1012, 506]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 threats")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 threats: 46 rich threats and 54 plain threats; 0 on a server")
print("The generator reads 3 threats")

