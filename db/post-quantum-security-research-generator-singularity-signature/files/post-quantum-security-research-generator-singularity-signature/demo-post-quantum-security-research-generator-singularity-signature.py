"""Demo program for the Post-Quantum Security Research Generator Database (post-quantum-security-research-generator-singularity-signature).
Run: python3 demo-post-quantum-security-research-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 protocols")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 protocols: 46 rich protocols and 54 plain protocols; 0 on a server")
print("The generator reads 3 protocols")

