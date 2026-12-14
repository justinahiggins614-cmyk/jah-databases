p=[5, 4, 3, 2, 1, 0]
ab_a=p[0]+p[1]+p[4]; ab_b=p[2]+p[3]+p[5]
ac_a=p[0]+p[1]+p[2]; ac_c=p[3]+p[4]+p[5]
bc_b=p[2]+p[3]+p[0]; bc_c=p[1]+p[4]+p[5]
ab=ab_a>ab_b; ac=ac_a>ac_c; bc=bc_b>bc_c
cyc=(ab and bc and not ac) or ((not ab) and (not bc) and ac)
if cyc: print(f'the profile has a Condorcet cycle: A beats B {max(ab_a,ab_b)} to {min(ab_a,ab_b)}, B beats C {max(bc_b,bc_c)} to {min(bc_b,bc_c)} and C beats A {max(ac_c,ac_a)} to {min(ac_c,ac_a)}')
else:
    w='A' if ab and ac else ('B' if (not ab) and bc else 'C')
    mg=min(ab_a-ab_b,ac_a-ac_c) if w=='A' else (min(ab_b-ab_a,bc_b-bc_c) if w=='B' else min(ac_c-ac_a,bc_c-bc_b))
    print(f'the profile has no Condorcet cycle: {w} is the Condorcet winner, beating both rivals with smallest margin {mg}')
