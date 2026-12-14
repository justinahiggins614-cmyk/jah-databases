"""Demo program for the Financial Model Generator Database (financial-model-generator-signature).
Run: python3 demo-financial-model-generator-signature.py
"""
units = [1221, 814, 407]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 forecasts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 forecasts: 46 rich forecasts and 54 plain forecasts; 0 on a server")
print("The generator reads 3 forecasts")

