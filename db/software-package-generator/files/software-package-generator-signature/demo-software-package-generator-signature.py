"""Demo program for the Software Package Generator Database (software-package-generator-signature).
Run: python3 demo-software-package-generator-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 packages")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 packages: 46 rich packages and 54 plain packages; 0 on a server")
print("The generator reads 3 packages")

