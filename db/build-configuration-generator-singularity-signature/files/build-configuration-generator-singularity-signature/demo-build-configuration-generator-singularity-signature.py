"""Demo program for the Build Configuration Generator Database (build-configuration-generator-singularity-signature).
Run: python3 demo-build-configuration-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 builds")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 builds: 46 rich builds and 54 plain builds; 0 on a server")
print("The generator reads 3 builds")

