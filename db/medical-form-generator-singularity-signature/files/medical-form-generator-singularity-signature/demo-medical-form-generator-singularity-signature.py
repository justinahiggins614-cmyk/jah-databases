"""Demo program for the Medical Form Generator Database (medical-form-generator-singularity-signature).
Run: python3 demo-medical-form-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 forms")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 forms: 46 rich forms and 54 plain forms; 0 on a server")
print("The generator reads 3 forms")

