from fractions import Fraction as F
T=[[F(1,4),F(1,4)],[F(1,4),F(1,4)]]; y=0
ts="[[1/4, 1/4], [1/4, 1/4]]"
print(f'Gibbs conditional P(X = 1 | Y = {y}) = {T[1][y]/(T[0][y]+T[1][y])} for joint table {ts}')
