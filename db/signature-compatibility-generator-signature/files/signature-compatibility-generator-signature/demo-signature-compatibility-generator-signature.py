"""Demo program for the Signature Compatibility Generator Database (signature-compatibility-generator-signature).
Run: python3 demo-signature-compatibility-generator-signature.py
"""
units = [375, 250, 125]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 compatibilities")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 compatibilities: 46 rich compatibilities and 54 plain compatibilities; 0 on a server")
print("The generator reads 3 compatibilities")

