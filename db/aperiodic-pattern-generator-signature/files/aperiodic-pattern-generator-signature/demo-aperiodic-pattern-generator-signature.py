k=8
a,b='0','01'
while len(b)<k: a,b=b,b+a
w=b[:k]
print(f"first {k} characters of the Fibonacci word are {w} with {w.count('1')} ones and {w.count('0')} zeros")
