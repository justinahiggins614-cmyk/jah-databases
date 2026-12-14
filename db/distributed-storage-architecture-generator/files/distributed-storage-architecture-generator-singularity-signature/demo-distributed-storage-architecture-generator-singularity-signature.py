"""Demo program for the Distributed Storage Architecture Generator Database (distributed-storage-architecture-generator-singularity-signature).
Run: python3 demo-distributed-storage-architecture-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 shards")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 shards: 46 rich shards and 54 plain shards; 0 on a server")
print("The generator reads 3 shards")

