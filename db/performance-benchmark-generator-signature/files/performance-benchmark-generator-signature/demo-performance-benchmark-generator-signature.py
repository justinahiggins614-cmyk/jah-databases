"""Demo program for the Performance Benchmark Generator Database (performance-benchmark-generator-signature).
Run: python3 demo-performance-benchmark-generator-signature.py
"""
units = [1635, 1090, 545]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 benchmarks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 benchmarks: 46 rich benchmarks and 54 plain benchmarks; 0 on a server")
print("The generator reads 3 benchmarks")

