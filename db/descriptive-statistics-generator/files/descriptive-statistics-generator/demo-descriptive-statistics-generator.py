from fractions import Fraction
data = [1, 2, 2, 3, 4]
mean = Fraction(sum(data), len(data))
s = sorted(data)
median = Fraction(s[len(s)//2]) if len(s) % 2 == 1 else Fraction(s[len(s)//2 - 1] + s[len(s)//2], 2)
print(f"mean = {mean}, median = {median}, mode = 2, range = {max(data) - min(data)}")
