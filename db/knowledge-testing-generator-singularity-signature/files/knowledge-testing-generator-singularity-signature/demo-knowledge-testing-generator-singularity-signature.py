"""Demo program for the Knowledge Testing Generator Database (knowledge-testing-generator-singularity-signature).
Run: python3 demo-knowledge-testing-generator-singularity-signature.py
"""
units = [1959, 1306, 653]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 questions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 questions: 46 rich questions and 54 plain questions; 0 on a server")
print("The generator reads 3 questions")

