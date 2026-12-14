"""Demo program for the Software Mutation Research Generator Database (software-mutation-research-generator-singularity-signature).
Run: python3 demo-software-mutation-research-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 mutants")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 mutants: 46 rich mutants and 54 plain mutants; 0 on a server")
print("The generator reads 3 mutants")

