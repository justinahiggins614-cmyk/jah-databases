"""Demo program for the RAG System Generator Database (rag-system-generator-signature).
Run: python3 demo-rag-system-generator-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 chunks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 chunks: 46 rich chunks and 54 plain chunks; 0 on a server")
print("The generator reads 3 chunks")

