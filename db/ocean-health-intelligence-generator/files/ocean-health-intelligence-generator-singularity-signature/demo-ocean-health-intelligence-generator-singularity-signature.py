"""Demo program for the Ocean Health Intelligence Generator Database (ocean-health-intelligence-generator-singularity-signature).
Run: python3 demo-ocean-health-intelligence-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 oceans")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 oceans: 46 rich oceans and 54 plain oceans; 0 on a server")
print("The generator reads 3 oceans")

