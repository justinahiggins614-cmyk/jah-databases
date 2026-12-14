"""Demo program for the Climate Simulation Generator Database (climate-simulation-generator-singularity-signature).
Run: python3 demo-climate-simulation-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 forecasts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 forecasts: 46 rich forecasts and 54 plain forecasts; 0 on a server")
print("The generator reads 3 forecasts")

