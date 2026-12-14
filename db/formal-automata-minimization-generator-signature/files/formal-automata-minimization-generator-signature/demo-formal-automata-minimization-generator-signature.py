n=4; start=0; delta=[[1, 1], [2, 2], [2, 2], [0, 0]]
seen={start}; stack=[start]
while stack:
    s=stack.pop()
    for a in range(2):
        t=delta[s][a]
        if t!=-1 and t not in seen:
            seen.add(t); stack.append(t)
reach=sorted(seen); unreach=[s for s in range(n) if s not in reach]
print(f"the reachable states are {reach} and the unreachable states are {unreach}")
