"""Demo program for the Security Test Generator Database (security-test-generator-signature).
Run: python3 demo-security-test-generator-signature.py
"""
units = [1086, 724, 362]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 checks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 checks: 46 rich checks and 54 plain checks; 0 on a server")
print("The generator reads 3 checks")

