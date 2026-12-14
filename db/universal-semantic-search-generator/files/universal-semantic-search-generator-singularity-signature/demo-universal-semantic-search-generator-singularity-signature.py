"""Demo program for the Universal Semantic Search Generator Database (universal-semantic-search-generator-singularity-signature).
Run: python3 demo-universal-semantic-search-generator-singularity-signature.py
"""
units = [1536, 1024, 512]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 searches")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 searches: 46 rich searches and 54 plain searches; 0 on a server")
print("The generator reads 3 searches")

