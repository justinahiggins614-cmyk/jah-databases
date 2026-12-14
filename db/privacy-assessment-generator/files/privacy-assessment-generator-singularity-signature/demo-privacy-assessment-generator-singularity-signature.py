"""Demo program for the Privacy Assessment Generator Database (privacy-assessment-generator-singularity-signature).
Run: python3 demo-privacy-assessment-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 assessments")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 assessments: 46 rich assessments and 54 plain assessments; 0 on a server")
print("The generator reads 3 assessments")

