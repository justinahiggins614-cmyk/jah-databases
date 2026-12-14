n=0
steps=['S']; cur='S'
for i in range(n):
    cur='a'*(i+1)+'S'+'b'*(i+1); steps.append(cur)
w='a'*n+'b'*n; wdisp=w if w else 'epsilon'; steps.append(wdisp)
print(f"{wdisp} is derived in {n+1} steps: {' => '.join(steps)}")
