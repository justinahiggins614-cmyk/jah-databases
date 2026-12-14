"""Demo program for the Generator Security Auditor Database (generator-security-auditor-singularity-signature).
Run: python3 demo-generator-security-auditor-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 findings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 findings: 46 rich findings and 54 plain findings; 0 on a server")
print("The generator reads 3 findings")

