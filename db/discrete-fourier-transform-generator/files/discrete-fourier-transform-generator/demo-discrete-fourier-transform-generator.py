from fractions import Fraction
def cfmt(re,im):
    re=Fraction(re); im=Fraction(im)
    if im==0: return str(re.numerator) if re.denominator==1 else f'{re.numerator}/{re.denominator}'
    if re==0:
        if im==1: return 'i'
        if im==-1: return '-i'
        return (str(im.numerator) if im.denominator==1 else f'{im.numerator}/{im.denominator}')+'i'
    s='+' if im>0 else '-'
    a=abs(im)
    ims='i' if a==1 else (str(a.numerator) if a.denominator==1 else f'{a.numerator}/{a.denominator}')+'i'
    return (str(re.numerator) if re.denominator==1 else f'{re.numerator}/{re.denominator}')+s+ims
x=[1, 0, 0, 0]
pw=[(1,0),(0,-1),(-1,0),(0,1)]
X=[]
for k in range(4):
    re=Fraction(0); im=Fraction(0)
    for n in range(4):
        p=pw[(n*k)%4]
        re+=x[n]*p[0]; im+=x[n]*p[1]
    X.append((re,im))
print(f"DFT of {x} is [" + ", ".join(cfmt(r,i) for r,i in X) + "]")
