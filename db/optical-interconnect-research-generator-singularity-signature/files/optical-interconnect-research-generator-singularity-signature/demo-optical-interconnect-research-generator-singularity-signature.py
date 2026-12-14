"""Demo program for the Optical Interconnect Research Generator Database (optical-interconnect-research-generator-singularity-signature).
Run: python3 demo-optical-interconnect-research-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 interconnects")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 interconnects: 46 rich interconnects and 54 plain interconnects; 0 on a server")
print("The generator reads 3 interconnects")

