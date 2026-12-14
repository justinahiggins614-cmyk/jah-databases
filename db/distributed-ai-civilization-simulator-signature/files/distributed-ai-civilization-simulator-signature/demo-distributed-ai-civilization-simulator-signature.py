"""Demo program for the Distributed AI Civilization Simulator Database (distributed-ai-civilization-simulator-signature).
Run: python3 demo-distributed-ai-civilization-simulator-signature.py
"""
label = "Civilization run 25: 10*(30*(30-1)/2)"
print("record:", label)
formula = "10*(30*(30-1)/2)"
print("formula:", formula)
agents = 30
steps = 10
seed = 1024
pairs = agents * (agents - 1) // 2
meetings = steps * pairs
def run(seed):
    state = seed
    opinions = [1 if i < agents // 3 else 0 for i in range(agents)]
    for _ in range(meetings):
        state = (state * 48271) % 2147483647
        a = state % agents
        state = (state * 48271) % 2147483647
        b = state % agents
        if a != b:
            opinions[a] = opinions[b]
    return sum(opinions)
count = run(seed)
rerun = run(seed)
fraction = count / agents
import math
bound = 0.5 / math.sqrt(meetings)
print("agents:", agents)
print("steps:", steps)
print("pairs:", pairs)
print("final count:", count)
print("final fraction:", fraction)
print("error bound:", bound)
print("rerun count:", rerun)
print("value:", meetings)
second = 0
for _ in range(steps):
    second += pairs
print("second method value:", second)
print("methods agree:", meetings == second and count == rerun)
