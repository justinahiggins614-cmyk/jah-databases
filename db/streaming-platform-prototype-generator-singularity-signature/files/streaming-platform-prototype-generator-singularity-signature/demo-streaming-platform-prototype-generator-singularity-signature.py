"""Demo program for the Streaming Platform Prototype Generator Database (streaming-platform-prototype-generator-singularity-signature).
Run: python3 demo-streaming-platform-prototype-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 streams")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 streams: 46 rich streams and 54 plain streams; 0 on a server")
print("The generator reads 3 streams")

