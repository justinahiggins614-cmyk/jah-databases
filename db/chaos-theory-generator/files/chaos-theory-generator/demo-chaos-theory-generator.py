r = 3.9
x = 0.25
for _ in range(50):
    x = r * x * (1 - x)
print("x_50 = " + format(x, ".6f"))
