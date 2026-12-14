"""Demo program for the Proposal Generator Database (proposal-generator-signature).
Run: python3 demo-proposal-generator-signature.py
"""
units = [1194, 796, 398]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 proposals")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 proposals: 46 rich proposals and 54 plain proposals; 0 on a server")
print("The generator reads 3 proposals")

