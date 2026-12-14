def fib(n):
    a,b=0,1
    for _ in range(n):
        a,b=b,a+b
    return a
print(f"A 2 by 2 rectangle has {fib(3)} domino tilings")
