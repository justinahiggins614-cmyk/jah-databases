from fractions import Fraction
def fr(x):
    x=Fraction(x)
    return str(x.numerator) if x.denominator==1 else f"{x.numerator}/{x.denominator}"
C=[[Fraction(3,5),Fraction(4,5)],[Fraction(4,5),Fraction(-3,5)]]
def walk(N, start=0, cycle=None):
    st={start:(Fraction(1),Fraction(0))}
    for _ in range(N):
        new={}
        for pos,(u,d) in st.items():
            u2=C[0][0]*u+C[0][1]*d
            d2=C[1][0]*u+C[1][1]*d
            for p,v in ((pos+1,(u2,Fraction(0))),(pos-1,(Fraction(0),d2))):
                a,b=new.get(p,(Fraction(0),Fraction(0)))
                new[p]=(a+v[0], b+v[1])
        st=new
    if cycle:
        st2={}
        for pos,(u,d) in st.items():
            p=pos%cycle; a,b=st2.get(p,(Fraction(0),Fraction(0))); st2[p]=(a+u,b+d)
        st=st2
    return st
def prob(st,pos):
    u,d=st.get(pos,(Fraction(0),Fraction(0))); return u*u+d*d
def msd(st):
    return sum(Fraction(pos*pos)*(u*u+d*d) for pos,(u,d) in st.items())
st=walk(3)
print(f"quantum walk on a line for 3 steps has probability {fr(prob(st, 1))} at position 1")
