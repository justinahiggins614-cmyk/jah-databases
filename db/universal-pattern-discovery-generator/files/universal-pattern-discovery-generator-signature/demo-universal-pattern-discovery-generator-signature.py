
def find_pattern(seq):
    def close(a,b): return abs(a-b) <= 1e-9*max(1,abs(a),abs(b))
    if all(v==seq[0] for v in seq):
        return ("constant", "every term equals %s" % seq[0], [seq[0],seq[0],seq[0]])
    d1=[seq[i]-seq[i-1] for i in range(1,len(seq))]
    if all(v==d1[0] for v in d1):
        d=d1[0]
        return ("arithmetic", "common difference %s" % d, [seq[0]+d*(len(seq)+k) for k in range(3)])
    if seq[0]!=0 and all(v!=0 for v in seq):
        ratios=[seq[g]/seq[g-1] for g in range(1,len(seq))]
        if all(close(v,ratios[0]) for v in ratios):
            r=ratios[0]
            return ("geometric", "common ratio %s" % (int(r) if r==int(r) else r), [seq[0]*(r**(len(seq)+k)) for k in range(3)])
    d2=[d1[i]-d1[i-1] for i in range(1,len(d1))]
    if len(d2)>=2 and all(v==d2[0] for v in d2):
        a2=d2[0]/2; b2=d1[0]-a2; c0=seq[0]
        if all(v==a2*n*n+b2*n+c0 for n,v in enumerate(seq)):
            return ("quadratic", "a = %s, b = %s, c = %s" % (fmt_num(a2),fmt_num(b2),fmt_num(c0)), [a2*n*n+b2*n+c0 for n in range(len(seq),len(seq)+3)])
    d3=[d2[i]-d2[i-1] for i in range(1,len(d2))]
    if len(d3)>=2 and all(v==d3[0] for v in d3):
        s0,s1,s2,s3=seq[0],seq[1],seq[2],seq[3]
        A=(s3-3*s2+3*s1-s0)/6; B=(s2-2*s1+s0)/2-3*A; C=(s1-s0)-A-B; D=s0
        if all(v==A*n**3+B*n*n+C*n+D for n,v in enumerate(seq)):
            return ("cubic", "a = %s, b = %s, c = %s, d = %s" % (fmt_num(A),fmt_num(B),fmt_num(C),fmt_num(D)), [A*n**3+B*n*n+C*n+D for n in range(len(seq),len(seq)+3)])
    if len(seq)>=4 and all(seq[n]==seq[n-1]+seq[n-2] for n in range(2,len(seq))):
        p,q=seq[-2],seq[-1]; nxt=[]
        for k in range(3):
            t=p+q; nxt.append(t); p,q=q,t
        return ("fibonacci-recurrence", "each term is the sum of the previous two terms", nxt)
    return None
def fmt_num(v):
    if isinstance(v,float) and v==int(v): return str(int(v))
    return str(v)
seq=[3, 7, 11, 15, 19, 23]
kind,params,nxt=find_pattern(seq)
label={'arithmetic':'an arithmetic progression with common difference '+fmt_num(int(params.split()[-1]) if params.split()[-1].lstrip('-').isdigit() else params.split()[-1]),'geometric':'a geometric progression with common ratio '+fmt_num(int(params.split()[-1]) if params.split()[-1].lstrip('-').isdigit() else params.split()[-1]),'fibonacci-recurrence':'a Fibonacci recurrence (each term is the sum of the previous two terms)','quadratic':'a quadratic polynomial with '+params}[kind]
print(f"sequence {seq} follows {label}; next terms are {', '.join(fmt_num(v) for v in nxt)}")
