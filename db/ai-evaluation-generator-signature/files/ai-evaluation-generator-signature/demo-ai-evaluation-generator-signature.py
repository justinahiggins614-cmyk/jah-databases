"""Demo program for the AI Evaluation Generator Database (ai-evaluation-generator-signature).
Run: python3 demo-ai-evaluation-generator-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 metrics")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 metrics: 46 rich metrics and 54 plain metrics; 0 on a server")
print("The generator reads 3 metrics")

