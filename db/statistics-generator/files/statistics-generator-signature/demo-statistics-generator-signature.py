"""Demo program for the Statistics Generator Database (statistics-generator-signature).
Run: python3 demo-statistics-generator-signature.py
"""
units = [1374, 916, 458]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 statistics")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 statistics: 46 rich statistics and 54 plain statistics; 0 on a server")
print("The generator reads 3 statistics")

