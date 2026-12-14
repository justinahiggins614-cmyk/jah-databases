from fractions import Fraction
tp,tn,fp,fn=90,80,10,20
acc=Fraction(tp+tn,tp+tn+fp+fn)
print(f'accuracy = {acc}')
