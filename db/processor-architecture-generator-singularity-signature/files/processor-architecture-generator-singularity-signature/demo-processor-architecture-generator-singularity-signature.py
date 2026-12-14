"""Demo program for the Processor Architecture Generator Database (processor-architecture-generator-singularity-signature).
Run: python3 demo-processor-architecture-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 architectures")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 architectures: 46 rich architectures and 54 plain architectures; 0 on a server")
print("The generator reads 3 architectures")

