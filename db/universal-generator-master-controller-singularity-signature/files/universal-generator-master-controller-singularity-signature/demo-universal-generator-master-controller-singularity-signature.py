"""Demo program for the Universal Generator Master Controller Database (universal-generator-master-controller-singularity-signature).
Run: python3 demo-universal-generator-master-controller-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 commands")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 commands: 46 rich commands and 54 plain commands; 0 on a server")
print("The generator reads 3 commands")

