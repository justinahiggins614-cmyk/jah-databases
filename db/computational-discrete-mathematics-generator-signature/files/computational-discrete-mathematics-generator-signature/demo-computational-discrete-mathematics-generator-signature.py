a=48; b=180
def gcd(x,y):
    x,y=abs(x),abs(y)
    while y: x,y=y,x%y
    return x
print("the greatest common divisor of " + str(a) + " and " + str(b) + " is " + str(gcd(a,b)))
