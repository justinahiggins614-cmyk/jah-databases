"""Demo program for the Universal Recommendation Generator Database (universal-recommendation-generator-singularity-signature).
Run: python3 demo-universal-recommendation-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 recommendations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 recommendations: 46 rich recommendations and 54 plain recommendations; 0 on a server")
print("The generator reads 3 recommendations")

