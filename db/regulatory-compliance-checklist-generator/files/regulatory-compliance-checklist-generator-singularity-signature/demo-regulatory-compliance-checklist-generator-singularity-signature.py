"""Demo program for the Regulatory Compliance Checklist Generator Database (regulatory-compliance-checklist-generator-singularity-signature).
Run: python3 demo-regulatory-compliance-checklist-generator-singularity-signature.py
"""
units = [2256, 1504, 752]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 rules")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 rules: 46 rich rules and 54 plain rules; 0 on a server")
print("The generator reads 3 rules")

