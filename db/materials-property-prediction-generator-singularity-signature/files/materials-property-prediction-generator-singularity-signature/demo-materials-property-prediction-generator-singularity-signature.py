"""Demo program for the Materials Property Prediction Generator Database (materials-property-prediction-generator-singularity-signature).
Run: python3 demo-materials-property-prediction-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 properties")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 properties: 46 rich properties and 54 plain properties; 0 on a server")
print("The generator reads 3 properties")

