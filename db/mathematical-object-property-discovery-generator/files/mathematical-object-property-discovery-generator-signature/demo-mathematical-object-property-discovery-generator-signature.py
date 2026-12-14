n=12
divs=[d for d in range(1,n+1) if n%d==0]
r=int(n**0.5)
sq=r*r==n
print((f'candidate properties of {n}: {n} is {r} squared, its divisors are 1, 2, 3, 4, 6, 12, and its divisor sum is {sum(divs)}') if sq else (f'candidate properties of {n}: {n} is not a perfect square, its divisors are 1, 2, 3, 4, 6, 12, and its divisor sum is {sum(divs)}'))
