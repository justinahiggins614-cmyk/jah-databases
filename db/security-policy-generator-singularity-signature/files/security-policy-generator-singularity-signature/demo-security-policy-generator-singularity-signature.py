"""Demo program for the Security Policy Generator Database (security-policy-generator-singularity-signature).
Run: python3 demo-security-policy-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 policies")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 policies: 46 rich policies and 54 plain policies; 0 on a server")
print("The generator reads 3 policies")

