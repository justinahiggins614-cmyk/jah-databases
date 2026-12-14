"""Demo program for the AI Benchmark Generator Database (ai-benchmark-generator-singularity-signature).
Run: python3 demo-ai-benchmark-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 tests")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 tests: 46 rich tests and 54 plain tests; 0 on a server")
print("The generator reads 3 tests")

