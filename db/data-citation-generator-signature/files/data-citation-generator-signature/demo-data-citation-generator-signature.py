"""Demo program for the Data Citation Generator Database (data-citation-generator-signature).
Run: python3 demo-data-citation-generator-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 citations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 citations: 46 rich citations and 54 plain citations; 0 on a server")
print("The generator reads 3 citations")

