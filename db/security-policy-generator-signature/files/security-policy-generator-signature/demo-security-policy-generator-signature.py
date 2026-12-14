"""Demo program for the Security Policy Generator Database (security-policy-generator-signature).
Run: python3 demo-security-policy-generator-signature.py
"""
units = [1509, 1006, 503]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 policies")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 policies: 46 rich policies and 54 plain policies; 0 on a server")
print("The generator reads 3 policies")

