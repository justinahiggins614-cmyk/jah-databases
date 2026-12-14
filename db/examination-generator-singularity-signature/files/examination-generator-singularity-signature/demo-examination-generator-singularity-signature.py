"""Demo program for the Examination Generator Database (examination-generator-singularity-signature).
Run: python3 demo-examination-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 exams")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 exams: 46 rich exams and 54 plain exams; 0 on a server")
print("The generator reads 3 exams")

