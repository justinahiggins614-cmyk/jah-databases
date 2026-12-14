word='abcabcabc'
n=len(word)
p=next(k for k in range(1,n+1) if all(word[i]==word[i%k] for i in range(n)))
print(f"word {word} has minimal period {p} with unit {word[:p]} repeated {n//p} times")
