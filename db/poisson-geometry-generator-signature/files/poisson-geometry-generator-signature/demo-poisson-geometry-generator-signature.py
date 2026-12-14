m=2; n=1; r=1; s=3
coef=m*s-n*r; qe=m+r-1; pe=n+s-1
def mono(c,qe,pe):
    vs=''
    vs+= ' q' if qe==1 else (' q^'+str(qe) if qe>1 else '')
    vs+= ' p' if pe==1 else (' p^'+str(pe) if pe>1 else '')
    if c==0: return '0'
    if not vs: return str(c)
    if c==1: return vs.strip()
    if c==-1: return '-'+vs.strip()
    return str(c)+vs
def op(c,qe,pe):
    return mono(1,qe,pe)
print("the Poisson bracket of " + op(1,m,n) + " and " + op(1,r,s) + " is " + mono(coef,qe,pe))
