"""Demo program for the Children's Science Quiz Generator Database (children-s-science-quiz-generator-singularity-signature).
Run: python3 demo-children-s-science-quiz-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 quizzes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 quizzes: 46 rich quizzes and 54 plain quizzes; 0 on a server")
print("The generator reads 3 quizzes")

