from fractions import Fraction as F
nAA,nAa,naa=4,4,2
N=nAA+nAa+naa; v=F(2*nAA+nAa,2*N)
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('allele A frequency = ' + s + ' from ' + str(nAA) + ' AA, ' + str(nAa) + ' Aa and ' + str(naa) + ' aa genotypes')
