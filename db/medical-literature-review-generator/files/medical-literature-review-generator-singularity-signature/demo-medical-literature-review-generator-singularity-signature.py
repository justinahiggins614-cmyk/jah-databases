"""Demo program for the Medical Literature Review Generator Database (medical-literature-review-generator-singularity-signature).
Run: python3 demo-medical-literature-review-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 reviews")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 reviews: 46 rich reviews and 54 plain reviews; 0 on a server")
print("The generator reads 3 reviews")

