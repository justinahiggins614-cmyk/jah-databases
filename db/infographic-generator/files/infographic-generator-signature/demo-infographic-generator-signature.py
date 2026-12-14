"""Demo program for the Infographic Generator Database (infographic-generator-signature).
Run: python3 demo-infographic-generator-signature.py
"""
units = [1725, 1150, 575]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 infographics")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 infographics: 46 rich infographics and 54 plain infographics; 0 on a server")
print("The generator reads 3 infographics")

