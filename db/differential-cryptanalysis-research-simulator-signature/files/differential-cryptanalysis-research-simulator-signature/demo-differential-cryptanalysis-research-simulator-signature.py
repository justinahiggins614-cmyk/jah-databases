S=[12, 5, 6, 11, 9, 0, 10, 13, 3, 14, 15, 8, 4, 7, 1, 2]
dx=1; dy=3
c=sum(1 for x in range(16) if S[x]^S[x^dx]==dy)
print(f'DDT: input difference {dx}, output difference {dy} occurs {c} times in 16, probability {c}/16 = {c/16:.4f}')
