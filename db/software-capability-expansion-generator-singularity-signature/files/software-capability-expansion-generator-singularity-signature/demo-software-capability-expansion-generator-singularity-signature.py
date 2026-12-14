"""Demo program for the Software Capability Expansion Generator Database (software-capability-expansion-generator-singularity-signature).
Run: python3 demo-software-capability-expansion-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 capabilities")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 capabilities: 46 rich capabilities and 54 plain capabilities; 0 on a server")
print("The generator reads 3 capabilities")

