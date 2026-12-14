"""Demo program for the Zero-Knowledge Proof Application Generator Database (zero-knowledge-proof-application-generator-singularity-signature).
Run: python3 demo-zero-knowledge-proof-application-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 proofs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 proofs: 46 rich proofs and 54 plain proofs; 0 on a server")
print("The generator reads 3 proofs")

