"""Demo program for the Backup System Generator Database (backup-system-generator-signature).
Run: python3 demo-backup-system-generator-signature.py
"""
units = [1563, 1042, 521]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 snapshots")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 snapshots: 46 rich snapshots and 54 plain snapshots; 0 on a server")
print("The generator reads 3 snapshots")

