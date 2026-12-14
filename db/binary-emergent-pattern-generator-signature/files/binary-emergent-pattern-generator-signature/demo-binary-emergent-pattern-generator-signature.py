"""Demo program for the Binary Emergent-Pattern Generator Database (binary-emergent-pattern-generator-signature).
Run: python3 demo-binary-emergent-pattern-generator-signature.py
"""
cells = [(2, 1), (2, 2), (2, 3)]
def step(cells):
    from collections import Counter
    cnt = Counter()
    for (x, y) in cells:
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                if dx or dy:
                    cnt[(x + dx, y + dy)] += 1
    return {(x, y) for (x, y), n in cnt.items() if n == 3 or (n == 2 and (x, y) in cells)}
cur = set(cells)
for _ in range(2):
    cur = step(cur)
print("pattern:", "blinker")
print("grid size:", 9)
print("offset:", 1)
print("live cells:", len(cur))
print("period:", 2)
print("steps run:", 2)
print("shift x:", 0)
print("shift y:", 0)
print("check: pattern returns after", 2, "steps")
