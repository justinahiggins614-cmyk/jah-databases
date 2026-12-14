x=1
s=0.0; term=1.0
for k in range(30):
    term=1.0 if k==0 else term*(-((x/2)*(x/2))/(k*k))
    s+=term
print(f"J_0(1) = {s:.10f} to ten decimal places, error less than 0.0000000001")
