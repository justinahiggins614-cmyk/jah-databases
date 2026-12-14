from fractions import Fraction
import math
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
def is_sq_frac(q):
    if q<0: return None
    sn,sd=math.isqrt(q.numerator),math.isqrt(q.denominator)
    return Fraction(sn,sd) if sn*sn==q.numerator and sd*sd==q.denominator else None
def fmt_cplx(p,q):
    if q==0: return fr(p)
    imag="i" if abs(q)==1 else fr(abs(q))+"i"
    if p==0: return imag if q>0 else "-"+imag
    return fr(p)+" + "+imag if q>0 else fr(p)+" - "+imag
def eigen2x2(a,b,c,d):
    a,b,c,d=(Fraction(x) for x in (a,b,c,d))
    tau=a+d; det=a*d-b*c; disc=tau*tau-4*det
    if disc>0:
        s=is_sq_frac(disc); l1=(tau+s)/2; l2=(tau-s)/2
        if l1>0 and l2>0: cls="unstable node"
        elif l1<0 and l2<0: cls="asymptotically stable node"
        elif l1==0 or l2==0: cls="non-hyperbolic: one zero eigenvalue"
        else: cls="saddle (unstable)"
        return fr(l1),fr(l2),cls
    if disc==0:
        lam=tau/2
        cls="asymptotically stable improper node" if tau<0 else ("unstable improper node" if tau>0 else "non-hyperbolic: zero matrix")
        return fr(lam),fr(lam),cls
    p=tau/2; q=is_sq_frac(-disc)/2
    cls="unstable spiral" if p>0 else ("asymptotically stable spiral" if p<0 else "center (neutrally stable)")
    return fmt_cplx(p,q),fmt_cplx(p,-q),cls
l1,l2,cls=eigen2x2(-3/1,0/1,0/1,-1/1)
traj={'asymptotically stable node':'approach the origin','unstable node':'leave the origin','saddle (unstable)':'approach along one direction and leave along another','asymptotically stable spiral':'spiral into the origin','unstable spiral':'spiral out of the origin','center (neutrally stable)':'circle the origin'}[cls]
print(f"the phase portrait at the origin is a {cls}: trajectories {traj}, with eigenvalues {l1} and {l2}")
