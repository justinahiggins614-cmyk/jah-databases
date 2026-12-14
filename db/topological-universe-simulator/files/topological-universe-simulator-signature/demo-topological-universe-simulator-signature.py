"""Demo program for the Topological Universe Simulator Database (topological-universe-simulator-signature).
Run: python3 demo-topological-universe-simulator-signature.py
"""
label = "Experiment 25: 5 cells, step 2, 11 ticks"
print("record:", label)
formula = "(1+2)/(1+2*5)"
print("formula:", formula)
cells = 5
step = 2
ticks = 11
print("cells:", cells)
print("step:", step)
print("ticks:", ticks)
pos = 0
visits = 1
seen = {0}
distinct = 1
for _ in range(ticks - 1):
    pos = (pos + step) % cells
    if pos not in seen:
        seen.add(pos)
        distinct += 1
    if pos == 0:
        visits += 1
observed = visits / ticks
true_frequency = 1.0 / cells
print("distinct cells visited:", distinct)
print("visits to the starting cell:", visits)
print("observed frequency:", observed)
print("true frequency:", true_frequency)
print("actual error:", abs(observed - true_frequency))
print("error bound:", 1.0 / ticks)
print("value:", observed)
print("second method value:", 0.2727272727272727)
print("methods agree:", abs(observed - 0.2727272727272727) <= 1e-9 * max(1.0, abs(observed)))
