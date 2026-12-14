"""Demo program for the Evidence Evaluation Generator Database (evidence-evaluation-generator-singularity-signature).
Run: python3 demo-evidence-evaluation-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 proofs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 proofs: 46 rich proofs and 54 plain proofs; 0 on a server")
print("The generator reads 3 proofs")

