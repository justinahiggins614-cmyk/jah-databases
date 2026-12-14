from fractions import Fraction
z=[1, 2, 3, 4]
n=4; mean=Fraction(sum(z),n)
devs=[Fraction(v)-mean for v in z]
num=sum(2*devs[i]*devs[i+1] for i in range(n-1))
den=sum(d*d for d in devs)
I=Fraction(n,2*(n-1))*num/den
print(f"Moran's I = {I}")
