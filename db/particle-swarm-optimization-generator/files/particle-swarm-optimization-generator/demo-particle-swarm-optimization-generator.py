def lcg(s): return (1103515245*s+12345)%2**31
a,starts,seed=2.0,[0.0, 1.0, 3.0],12345
xs=list(starts); vs=[0.0]*len(xs); pb=list(xs); pf=[(x-a)**2 for x in xs]
gb=xs[pf.index(min(pf))]; gf=min(pf); s=seed
for _ in range(3):
    for i in range(len(xs)):
        s=lcg(s); r1=s/2**31; s=lcg(s); r2=s/2**31
        vs[i]=0.7*vs[i]+1.5*r1*(pb[i]-xs[i])+1.5*r2*(gb-xs[i])
        xs[i]=xs[i]+vs[i]
        fv=(xs[i]-a)**2
        if fv<pf[i]: pf[i]=fv; pb[i]=xs[i]
        if fv<gf: gf=fv; gb=xs[i]
print(f'best fitness after 3 steps ≈ {gf:.10f}')
