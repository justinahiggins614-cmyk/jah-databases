"""Demo program for the Electrical Load Calculator Generator Database (electrical-load-calculator-generator-singularity-signature).
Run: python3 demo-electrical-load-calculator-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 loads")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 loads: 46 rich loads and 54 plain loads; 0 on a server")
print("The generator reads 3 loads")

