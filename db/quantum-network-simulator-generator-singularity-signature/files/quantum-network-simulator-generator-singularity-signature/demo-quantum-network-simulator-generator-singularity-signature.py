"""Demo program for the Quantum Network Simulator Generator Database (quantum-network-simulator-generator-singularity-signature).
Run: python3 demo-quantum-network-simulator-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 qubits")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 qubits: 46 rich qubits and 54 plain qubits; 0 on a server")
print("The generator reads 3 qubits")

