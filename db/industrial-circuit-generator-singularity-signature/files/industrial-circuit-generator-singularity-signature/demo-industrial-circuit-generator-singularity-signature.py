"""Demo program for the Industrial Circuit Generator Database (industrial-circuit-generator-singularity-signature).
Run: python3 demo-industrial-circuit-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 circuits")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 circuits: 46 rich circuits and 54 plain circuits; 0 on a server")
print("The generator reads 3 circuits")

