"""Demo program for the Software-to-Hardware Bridge Generator Database (software-to-hardware-bridge-generator-singularity-signature).
Run: python3 demo-software-to-hardware-bridge-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 bridges")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 bridges: 46 rich bridges and 54 plain bridges; 0 on a server")
print("The generator reads 3 bridges")

