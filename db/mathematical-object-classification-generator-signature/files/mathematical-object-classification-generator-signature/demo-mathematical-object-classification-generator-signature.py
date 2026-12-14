n=7
def is_prime(k):
    d=2
    while d*d<=k:
        if k%d==0: return False
        d+=1
    return k>=2
print(f'{n} is prime' if is_prime(n) else (f'{n} is composite' if n>1 else '1 is neither prime nor composite'))
