def fib(n):
    a,b=0,1
    for _ in range(n):
        a,b=b,a+b
    return a
def lucas(n):
    a,b=2,1
    for _ in range(n):
        a,b=b,a+b
    return a
print(f'F_10 = {fib(10)}')
