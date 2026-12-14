"""Demo program for the Knowledge Synthesis Generator Database (knowledge-synthesis-generator-singularity-signature).
Run: python3 demo-knowledge-synthesis-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 summaries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 summaries: 46 rich summaries and 54 plain summaries; 0 on a server")
print("The generator reads 3 summaries")

