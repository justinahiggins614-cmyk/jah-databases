"""Demo program for the Browser Extension Generator Database (browser-extension-generator-signature).
Run: python3 demo-browser-extension-generator-signature.py
"""
units = [366, 244, 122]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 extensions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 extensions: 46 rich extensions and 54 plain extensions; 0 on a server")
print("The generator reads 3 extensions")

