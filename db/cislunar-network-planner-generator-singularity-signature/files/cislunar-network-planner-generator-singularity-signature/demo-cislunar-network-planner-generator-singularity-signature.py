"""Demo program for the Cislunar Network Planner Generator Database (cislunar-network-planner-generator-singularity-signature).
Run: python3 demo-cislunar-network-planner-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 planners")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 planners: 46 rich planners and 54 plain planners; 0 on a server")
print("The generator reads 3 planners")

