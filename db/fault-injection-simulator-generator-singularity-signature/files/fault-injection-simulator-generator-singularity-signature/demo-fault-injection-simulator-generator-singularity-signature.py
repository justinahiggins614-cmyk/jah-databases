"""Demo program for the Fault Injection Simulator Generator Database (fault-injection-simulator-generator-singularity-signature).
Run: python3 demo-fault-injection-simulator-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 faults")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 faults: 46 rich faults and 54 plain faults; 0 on a server")
print("The generator reads 3 faults")

