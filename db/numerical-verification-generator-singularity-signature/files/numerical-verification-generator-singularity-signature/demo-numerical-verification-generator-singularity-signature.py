"""Demo program for the Numerical Verification Generator Database (numerical-verification-generator-singularity-signature).
Run: python3 demo-numerical-verification-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 verifications")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 verifications: 46 rich verifications and 54 plain verifications; 0 on a server")
print("The generator reads 3 verifications")

