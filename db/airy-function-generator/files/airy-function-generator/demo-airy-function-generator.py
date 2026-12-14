import math
C1=0.35502805388781724; C2=0.2588194037928068; SQ3=math.sqrt(3)
def fg(x):
    f=0.0; g=0.0; fp=0.0; gp=0.0
    t=1.0
    for k in range(25):
        f+=t
        if k<24: t*=3*(1/3+k)*x*x*x/((3*k+1)*(3*k+2)*(3*k+3))
    u=x
    for k in range(25):
        g+=u
        if k<24: u*=3*(2/3+k)*x*x*x/((3*k+2)*(3*k+3)*(3*k+4))
    s=x*x/2
    for k in range(1,25):
        fp+=s
        if k<24: s*=3*(1/3+k)*x*x*x/((3*k)*(3*k+1)*(3*k+2))
    r=1.0
    for k in range(25):
        gp+=r
        if k<24: r*=3*(2/3+k)*x*x*x/((3*k+1)*(3*k+2)*(3*k+3))
    return f,g,fp,gp
def vals(x):
    f,g,fp,gp=fg(x)
    return (C1*f-C2*g, SQ3*(C1*f+C2*g), C1*fp-C2*gp, SQ3*(C1*fp+C2*gp))
v=vals(0)[0]
print(f"Ai(0) = {v:.10f} to ten decimal places, error less than 0.0000000001")
