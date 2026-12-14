"""Demo program for the Quantum Key Distribution Research Generator Database (quantum-key-distribution-research-generator-singularity-signature).
Run: python3 demo-quantum-key-distribution-research-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 keys")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 keys: 46 rich keys and 54 plain keys; 0 on a server")
print("The generator reads 3 keys")

