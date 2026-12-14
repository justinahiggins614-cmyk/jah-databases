"""Demo program for the Presentation Generator Database (presentation-generator-singularity-signature).
Run: python3 demo-presentation-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 presentations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 presentations: 46 rich presentations and 54 plain presentations; 0 on a server")
print("The generator reads 3 presentations")

