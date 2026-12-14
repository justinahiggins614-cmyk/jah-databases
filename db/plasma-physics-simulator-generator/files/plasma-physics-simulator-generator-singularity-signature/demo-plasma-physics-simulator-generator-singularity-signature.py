"""Demo program for the Plasma Physics Simulator Generator Database (plasma-physics-simulator-generator-singularity-signature).
Run: python3 demo-plasma-physics-simulator-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 simulators")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 simulators: 46 rich simulators and 54 plain simulators; 0 on a server")
print("The generator reads 3 simulators")

