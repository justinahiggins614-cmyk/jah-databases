def fib(n):
    a,b=0,1
    for _ in range(n):
        a,b=b,a+b
    return a
print(f"Fibonacci word W_{3} has length {fib(4)} with {fib(3)} A letters and {fib(2)} B letters")
