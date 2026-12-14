"""Demo program for the AI Model Comparison Generator Database (ai-model-comparison-generator-singularity-signature).
Run: python3 demo-ai-model-comparison-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 scores")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 scores: 46 rich scores and 54 plain scores; 0 on a server")
print("The generator reads 3 scores")

