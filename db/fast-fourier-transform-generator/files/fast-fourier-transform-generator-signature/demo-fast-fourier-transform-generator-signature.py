from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f'{x.numerator}/{x.denominator}'
def cfmt(re,im):
    re=Fraction(re); im=Fraction(im)
    if im==0: return fr(re)
    if re==0:
        if im==1: return 'i'
        if im==-1: return '-i'
        return fr(im)+'i'
    s='+' if im>0 else '-'
    a=abs(im)
    ims='i' if a==1 else fr(a)+'i'
    return fr(re)+s+ims
a=(1, 2); b=(3, 4); w=(1, 0)
bw=(b[0]*w[0]-b[1]*w[1], b[0]*w[1]+b[1]*w[0])
o0=(a[0]+bw[0], a[1]+bw[1]); o1=(a[0]-bw[0], a[1]-bw[1])
wname='1'
print(f"butterfly of {cfmt(*a)} and {cfmt(*b)} with twiddle {wname} gives {cfmt(*o0)} and {cfmt(*o1)}")
