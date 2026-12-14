"""Demo program for the Build Configuration Generator Database (build-configuration-generator-signature).
Run: python3 demo-build-configuration-generator-signature.py
"""
units = [1122, 748, 374]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 configurations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 configurations: 46 rich configurations and 54 plain configurations; 0 on a server")
print("The generator reads 3 configurations")

