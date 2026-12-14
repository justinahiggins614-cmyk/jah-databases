"""Demo program for the Medical Report Formatter Generator Database (medical-report-formatter-generator-singularity-signature).
Run: python3 demo-medical-report-formatter-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 formats")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 formats: 46 rich formats and 54 plain formats; 0 on a server")
print("The generator reads 3 formats")

