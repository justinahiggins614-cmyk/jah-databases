"""Demo program for the Spatial Computing Architecture Inventor Database (spatial-computing-architecture-inventor).
Run: python3 demo-spatial-computing-architecture-inventor.py
"""
width = 3
height = 3
cells = width * height
horizontal_edges = (width - 1) * height
vertical_edges = width * (height - 1)
total_edges = horizontal_edges + vertical_edges
print("width:", width)
print("width minus one:", width - 1)
print("height:", height)
print("height minus one:", height - 1)
print("cells:", cells)
print("horizontal edges:", horizontal_edges)
print("vertical edges:", vertical_edges)
print("total edges:", total_edges)
