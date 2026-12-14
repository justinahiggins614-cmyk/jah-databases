"""Demo program for the Robotics Control Generator Database (robotics-control-generator-signature).
Run: python3 demo-robotics-control-generator-signature.py
"""
units = [1455, 970, 485]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 controls")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 controls: 46 rich controls and 54 plain controls; 0 on a server")
print("The generator reads 3 controls")

