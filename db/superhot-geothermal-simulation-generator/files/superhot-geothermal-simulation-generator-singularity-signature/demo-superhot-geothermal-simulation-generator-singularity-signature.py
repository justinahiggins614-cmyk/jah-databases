"""Demo program for the Superhot Geothermal Simulation Generator Database (superhot-geothermal-simulation-generator-singularity-signature).
Run: python3 demo-superhot-geothermal-simulation-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 simulations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 simulations: 46 rich simulations and 54 plain simulations; 0 on a server")
print("The generator reads 3 simulations")

