from fractions import Fraction as F
lo=F(0,1); hi=F(2,1); t=F(1,1); S=F(1,4)
n=int((hi-lo)/F(1,10)); pts=[lo+i*F(1,10) for i in range(n+1)]
def loss(mu): return S+(mu-t)**2
muh=max(pts,key=loss); vh=loss(muh)
print(f'worst-case expected loss approx = {vh} at mean = {muh}')
