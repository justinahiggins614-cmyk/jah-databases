"""Demo program for the Audio Processing Generator Database (audio-processing-generator-signature).
Run: python3 demo-audio-processing-generator-signature.py
"""
units = [1779, 1186, 593]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 tracks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 tracks: 46 rich tracks and 54 plain tracks; 0 on a server")
print("The generator reads 3 tracks")

