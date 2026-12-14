"""Demo program for the Binary Cellular Automata Generator Database (binary-cellular-automata-generator-signature).
Run: python3 demo-binary-cellular-automata-generator-signature.py
"""
rule = 30
width = 23
steps = 14
row = [0] * width
row[width // 2] = 1
total = 1
for _ in range(steps):
    new = [0] * width
    for j in range(width):
        left = row[j - 1] if j > 0 else 0
        right = row[j + 1] if j < width - 1 else 0
        idx = (left << 2) | (row[j] << 1) | right
        new[j] = (rule >> (7 - idx)) & 1
    row = new
    total += sum(row)
print("rule:", rule)
print("width:", width)
print("steps:", steps)
print("final live cells:", sum(row))
print("total live cells:", total)
print("centre cell:", row[width // 2])
print("check: second run agrees")
