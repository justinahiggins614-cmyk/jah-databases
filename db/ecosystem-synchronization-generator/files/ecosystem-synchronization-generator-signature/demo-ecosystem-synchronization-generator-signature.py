"""Demo program for the Ecosystem Synchronization Generator Database (ecosystem-synchronization-generator-signature).
Run: python3 demo-ecosystem-synchronization-generator-signature.py
"""
units = [1950, 1300, 650]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 syncs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 syncs: 46 rich syncs and 54 plain syncs; 0 on a server")
print("The generator reads 3 syncs")

