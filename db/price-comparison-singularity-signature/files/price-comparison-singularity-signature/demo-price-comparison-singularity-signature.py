"""Demo program for the Price Comparison Database (price-comparison-singularity-signature).
Run: python3 demo-price-comparison-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 prices")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 prices: 46 rich prices and 54 plain prices; 0 on a server")
print("The generator reads 3 prices")

