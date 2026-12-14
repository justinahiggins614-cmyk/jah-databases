word='radar'
n=len(word)
if word==word[::-1]:
    print(f"word {word} is a palindrome: reflection symmetry holds with {sum(1 for i in range(n//2) if word[i]==word[n-1-i])} matching pairs")
else:
    bad=[i for i in range(n//2) if word[i]!=word[n-1-i]][0]
    print(f"word {word} is not a palindrome: reflection symmetry fails at pair {bad} ({word[bad]} against {word[n-1-bad]})")
