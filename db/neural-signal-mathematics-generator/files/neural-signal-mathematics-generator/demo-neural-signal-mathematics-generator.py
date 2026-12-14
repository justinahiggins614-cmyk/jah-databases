from fractions import Fraction as F
spikes,t=40,2
v=F(spikes,t)
s=str(v.numerator) if v.denominator==1 else str(v.numerator)+'/'+str(v.denominator)
print('firing rate = ' + s + ' for ' + str(spikes) + ' spikes in ' + str(t) + ' seconds')
