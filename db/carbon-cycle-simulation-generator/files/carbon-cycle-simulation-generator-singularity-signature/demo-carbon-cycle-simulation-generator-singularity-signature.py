"""Demo program for the Carbon Cycle Simulation Generator Database (carbon-cycle-simulation-generator-singularity-signature).
Run: python3 demo-carbon-cycle-simulation-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 simulations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 simulations: 46 rich simulations and 54 plain simulations; 0 on a server")
print("The generator reads 3 simulations")

