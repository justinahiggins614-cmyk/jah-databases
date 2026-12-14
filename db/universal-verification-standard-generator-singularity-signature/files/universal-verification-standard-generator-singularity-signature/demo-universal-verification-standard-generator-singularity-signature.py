"""Demo program for the Universal Verification Standard Generator Database (universal-verification-standard-generator-singularity-signature).
Run: python3 demo-universal-verification-standard-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 verifications")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 verifications: 46 rich verifications and 54 plain verifications; 0 on a server")
print("The generator reads 3 verifications")

