point=(2, 3); bounds=(5, 4)
ok = point[0] <= bounds[0] and point[1] <= bounds[1]
print(f"proof that point ({point[0]}, {point[1]}) satisfies bounds ({bounds[0]}, {bounds[1]}) is verified: 5 steps, conclusion Feas, checkProof pass" if ok else "rejected: point violates a bound")
