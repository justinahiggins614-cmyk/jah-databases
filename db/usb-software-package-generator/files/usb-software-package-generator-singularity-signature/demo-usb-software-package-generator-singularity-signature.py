"""Demo program for the Usb Software Package Generator Database (usb-software-package-generator-singularity-signature).
Run: python3 demo-usb-software-package-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 bundles")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 bundles: 46 rich bundles and 54 plain bundles; 0 on a server")
print("The generator reads 3 bundles")

