"""Demo program for the Software Attestation Generator Database (software-attestation-generator-singularity-signature).
Run: python3 demo-software-attestation-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 attestations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 attestations: 46 rich attestations and 54 plain attestations; 0 on a server")
print("The generator reads 3 attestations")

