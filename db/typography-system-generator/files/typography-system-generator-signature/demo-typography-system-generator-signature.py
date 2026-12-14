"""Demo program for the Typography System Generator Database (typography-system-generator-signature).
Run: python3 demo-typography-system-generator-signature.py
"""
units = [1716, 1144, 572]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 fonts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 fonts: 46 rich fonts and 54 plain fonts; 0 on a server")
print("The generator reads 3 fonts")

