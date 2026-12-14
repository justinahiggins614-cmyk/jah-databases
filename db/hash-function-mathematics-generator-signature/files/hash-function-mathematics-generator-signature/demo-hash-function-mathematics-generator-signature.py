def polyhash(word, base, mod):
    h = 0
    for ch in word:
        h = (h * base + (ord(ch) - 96)) % mod
    return h
def toyhash(x, m):
    return (31 * x + 7) % m
print(f"the toy polynomial hash of 'abc' with base 31 mod 97 is {polyhash('abc',31,97)}")
