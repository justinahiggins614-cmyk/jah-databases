"""Demo program for the Security Audit Generator Database (security-audit-generator-singularity-signature).
Run: python3 demo-security-audit-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 audits")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 audits: 46 rich audits and 54 plain audits; 0 on a server")
print("The generator reads 3 audits")

