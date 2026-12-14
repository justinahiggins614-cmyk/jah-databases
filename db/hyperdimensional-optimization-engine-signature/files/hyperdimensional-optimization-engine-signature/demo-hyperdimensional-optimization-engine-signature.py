"""Demo program for the Hyperdimensional Optimization Engine Database (hyperdimensional-optimization-engine-signature).
Run: python3 demo-hyperdimensional-optimization-engine-signature.py
"""
label = "Optimization 25: vertex of 1x^2+(-10)x+1"
print("record:", label)
formula = "(0-(-10))/(2*1)"
print("formula:", formula)
a = 1
b = -10
c = 1
lo = 2
hi = 8
print("leading coefficient:", a)
print("linear coefficient:", b)
print("constant term:", c)
print("lower bracket:", lo)
print("upper bracket:", hi)
print("starting bracket width:", hi - lo)
print("iterations:", 12)
print("shrink numerator:", 2)
print("shrink denominator:", 3)
def f(x):
    return a*x*x + b*x + c
lo0 = lo
hi0 = hi
for _ in range(12):
    m1 = lo + (hi - lo) / 3
    m2 = hi - (hi - lo) / 3
    if f(m1) < f(m2):
        hi = m2
    else:
        lo = m1
approximation = (lo + hi) / 2
vertex = -b / (2 * a)
actual_error = abs(approximation - vertex)
error_bound = (hi0 - lo0) * (2.0 / 3.0) ** 12
f_vertex = c - a * vertex * vertex
f_approx = a * approximation * approximation + b * approximation + c
print("vertex:", vertex)
print("approximation:", approximation)
print("actual error:", actual_error)
print("error bound:", error_bound)
print("function value at vertex:", f_vertex)
print("function value at approximation:", f_approx)
print("function gap:", f_approx - f_vertex)
print("squared-distance gap:", a * (approximation - vertex) ** 2)
print("function-value bound:", a * error_bound * error_bound)
print("value:", vertex)
print("second method value:", (-b / 2) / a)
print("methods agree:", abs(vertex - ((-b / 2) / a)) <= 1e-9 * max(1.0, abs(vertex)))
