"""Demo program for the Energy Consumption Analyzer Generator Database (energy-consumption-analyzer-generator-singularity-signature).
Run: python3 demo-energy-consumption-analyzer-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 meters")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 meters: 46 rich meters and 54 plain meters; 0 on a server")
print("The generator reads 3 meters")

