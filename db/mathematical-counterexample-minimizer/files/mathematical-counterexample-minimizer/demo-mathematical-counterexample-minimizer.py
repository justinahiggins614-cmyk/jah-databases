def isp(n):
    if n<2: return False
    i=2
    while i*i<=n:
        if n%i==0: return False
        i+=1
    return True
def spf(n):
    i=2
    while i*i<=n:
        if n%i==0: return i
        i+=1
    return n
var='n'
for t in range(0,100):
    v=t*t+t+41
    if not isp(v): break
print('the smallest counterexample to ' + chr(39) + 'n squared + n + 41 is prime for all n' + chr(39) + ' is ' + var + ' = ' + str(t) + ', giving ' + str(v) + ' = ' + str(spf(v)) + ' times ' + str(v//spf(v)))
