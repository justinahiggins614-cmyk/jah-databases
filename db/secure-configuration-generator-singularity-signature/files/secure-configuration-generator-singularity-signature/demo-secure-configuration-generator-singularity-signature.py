"""Demo program for the Secure Configuration Generator Database (secure-configuration-generator-singularity-signature).
Run: python3 demo-secure-configuration-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 profiles")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 profiles: 46 rich profiles and 54 plain profiles; 0 on a server")
print("The generator reads 3 profiles")

