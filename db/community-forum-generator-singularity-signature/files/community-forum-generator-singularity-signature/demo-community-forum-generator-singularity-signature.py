"""Demo program for the Community Forum Generator Database (community-forum-generator-singularity-signature).
Run: python3 demo-community-forum-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 threads")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 threads: 46 rich threads and 54 plain threads; 0 on a server")
print("The generator reads 3 threads")

