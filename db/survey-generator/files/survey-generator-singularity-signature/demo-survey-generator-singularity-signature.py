"""Demo program for the Survey Generator Database (survey-generator-singularity-signature).
Run: python3 demo-survey-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 surveys")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 surveys: 46 rich surveys and 54 plain surveys; 0 on a server")
print("The generator reads 3 surveys")

