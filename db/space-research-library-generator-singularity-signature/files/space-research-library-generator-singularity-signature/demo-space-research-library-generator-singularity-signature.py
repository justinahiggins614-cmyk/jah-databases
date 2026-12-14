"""Demo program for the Space Research Library Generator Database (space-research-library-generator-singularity-signature).
Run: python3 demo-space-research-library-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 volumes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 volumes: 46 rich volumes and 54 plain volumes; 0 on a server")
print("The generator reads 3 volumes")

