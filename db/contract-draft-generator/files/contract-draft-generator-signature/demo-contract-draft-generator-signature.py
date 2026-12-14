"""Demo program for the Contract Draft Generator Database (contract-draft-generator-signature).
Run: python3 demo-contract-draft-generator-signature.py
"""
units = [1185, 790, 395]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 contracts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 contracts: 46 rich contracts and 54 plain contracts; 0 on a server")
print("The generator reads 3 contracts")

