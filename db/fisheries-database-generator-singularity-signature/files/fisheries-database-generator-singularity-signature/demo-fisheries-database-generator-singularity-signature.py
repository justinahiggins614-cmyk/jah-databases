"""Demo program for the Fisheries Database Generator Database (fisheries-database-generator-singularity-signature).
Run: python3 demo-fisheries-database-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 stocks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 stocks: 46 rich stocks and 54 plain stocks; 0 on a server")
print("The generator reads 3 stocks")

