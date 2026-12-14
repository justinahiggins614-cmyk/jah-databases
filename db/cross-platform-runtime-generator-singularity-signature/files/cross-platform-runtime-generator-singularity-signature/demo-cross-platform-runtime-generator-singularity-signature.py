"""Demo program for the Cross-Platform Runtime Generator Database (cross-platform-runtime-generator-singularity-signature).
Run: python3 demo-cross-platform-runtime-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 runtimes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 runtimes: 46 rich runtimes and 54 plain runtimes; 0 on a server")
print("The generator reads 3 runtimes")

