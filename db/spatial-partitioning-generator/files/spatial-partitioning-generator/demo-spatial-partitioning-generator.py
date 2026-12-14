x=5; y=6
i=x//4; j=y//4; idx=i+4*j
print(f"point ({x}, {y}) in the quadtree over [0, 16) x [0, 16) at depth 2 lies in cell ({i}, {j}), index {idx}, with bounds x in [{4*i}, {4*i+4}) and y in [{4*j}, {4*j+4})")
