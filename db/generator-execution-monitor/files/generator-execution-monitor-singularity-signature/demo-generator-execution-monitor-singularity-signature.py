"""Demo program for the Generator Execution Monitor Database (generator-execution-monitor-singularity-signature).
Run: python3 demo-generator-execution-monitor-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 runs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 runs: 46 rich runs and 54 plain runs; 0 on a server")
print("The generator reads 3 runs")

