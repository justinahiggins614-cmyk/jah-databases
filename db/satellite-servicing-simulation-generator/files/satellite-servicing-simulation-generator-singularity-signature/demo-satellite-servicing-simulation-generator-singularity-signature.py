"""Demo program for the Satellite Servicing Simulation Generator Database (satellite-servicing-simulation-generator-singularity-signature).
Run: python3 demo-satellite-servicing-simulation-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 services")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 services: 46 rich services and 54 plain services; 0 on a server")
print("The generator reads 3 services")

