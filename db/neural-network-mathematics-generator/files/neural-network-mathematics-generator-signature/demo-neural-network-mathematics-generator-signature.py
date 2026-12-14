import math
def sigmoid(z):
    return 1/(1+math.exp(-z))
def neuron(w,x,b):
    z=sum(wi*xi for wi,xi in zip(w,x))+b
    return z, sigmoid(z)
z,a=neuron([0.5, -0.2],[1.0, 2.0],0.1)
print(f"Neuron with weights { '0.5, -0.2' }, inputs { '1, 2' } and bias { 0.1 } gives activation {a:.4f}")
