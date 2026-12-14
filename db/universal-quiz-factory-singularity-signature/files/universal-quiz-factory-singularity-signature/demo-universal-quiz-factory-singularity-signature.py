"""Demo program for the Universal Quiz Factory Database (universal-quiz-factory-singularity-signature).
Run: python3 demo-universal-quiz-factory-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 quizzes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 quizzes: 46 rich quizzes and 54 plain quizzes; 0 on a server")
print("The generator reads 3 quizzes")

