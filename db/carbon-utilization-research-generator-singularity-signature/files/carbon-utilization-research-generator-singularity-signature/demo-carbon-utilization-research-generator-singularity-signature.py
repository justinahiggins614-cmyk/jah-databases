"""Demo program for the Carbon Utilization Research Generator Database (carbon-utilization-research-generator-singularity-signature).
Run: python3 demo-carbon-utilization-research-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 researches")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 researches: 46 rich researches and 54 plain researches; 0 on a server")
print("The generator reads 3 researches")

