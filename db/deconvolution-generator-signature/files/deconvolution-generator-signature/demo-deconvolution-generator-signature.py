from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
y=['1', '3', '5', '3']; h=[1, 1]
yy=[Fraction(v) for v in y]; hh=[Fraction(v) for v in h]
x=[]
for k in range(len(yy)-len(hh)+1):
    x.append((yy[k]-sum(x[i]*hh[k-i] for i in range(k) if 0<=k-i<len(hh)))/hh[0])
print("deconvolution of [" + ", ".join(fr(v) for v in yy) + "] by " + str(h) + " is [" + ", ".join(fr(v) for v in x) + "]")
