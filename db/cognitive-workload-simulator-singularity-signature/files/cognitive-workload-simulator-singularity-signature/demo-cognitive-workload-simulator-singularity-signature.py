"""Demo program for the Cognitive Workload Simulator Database (cognitive-workload-simulator-singularity-signature).
Run: python3 demo-cognitive-workload-simulator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 workloads")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 workloads: 46 rich workloads and 54 plain workloads; 0 on a server")
print("The generator reads 3 workloads")

