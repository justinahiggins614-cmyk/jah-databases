"""Demo program for the Microgrid Design Generator Database (microgrid-design-generator-singularity-signature).
Run: python3 demo-microgrid-design-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 microgrids")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 microgrids: 46 rich microgrids and 54 plain microgrids; 0 on a server")
print("The generator reads 3 microgrids")

