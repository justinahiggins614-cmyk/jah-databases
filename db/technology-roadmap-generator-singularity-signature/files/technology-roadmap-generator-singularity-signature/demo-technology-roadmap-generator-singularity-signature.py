"""Demo program for the Technology Roadmap Generator Database (technology-roadmap-generator-singularity-signature).
Run: python3 demo-technology-roadmap-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 milestones")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 milestones: 46 rich milestones and 54 plain milestones; 0 on a server")
print("The generator reads 3 milestones")

