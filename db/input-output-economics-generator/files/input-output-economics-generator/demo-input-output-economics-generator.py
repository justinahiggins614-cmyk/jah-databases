from fractions import Fraction
A=[[[1, 4], [1, 4]], [[1, 2], [1, 4]]]
a=Fraction(A[0][0][0],A[0][0][1]); b=Fraction(A[0][1][0],A[0][1][1])
c=Fraction(A[1][0][0],A[1][0][1]); d=Fraction(A[1][1][0],A[1][1][1])
det=(1-a)*(1-d)-b*c
L=[[(1-d)/det,b/det],[c/det,(1-a)/det]]
print(f'L = [[{L[0][0]}, {L[0][1]}], [{L[1][0]}, {L[1][1]}]]')
