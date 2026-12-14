from fractions import Fraction
points=[(0.0, 1.1), (1.0, 2.9), (2.0, 5.1), (3.0, 6.9), (4.0, 9.1)]
S=[[sum(Fraction(px)**(i+j) for px,py in points) for j in range(2)] for i in range(2)]
T=[sum(Fraction(py)*Fraction(px)**i for px,py in points) for i in range(2)]
det=S[0][0]*S[1][1]-S[0][1]*S[1][0]
a=(T[0]*S[1][1]-T[1]*S[0][1])/det
bb=(S[0][0]*T[1]-S[1][0]*T[0])/det
res=[abs(float(a)+float(bb)*px-py) for px,py in points]
print(f"slope = {float(bb):.10f}")
print(f"intercept = {float(a):.10f}")
print(f"max residual = {max(res):.3e}")
print(f"error bound = {max(res):.3e}")
