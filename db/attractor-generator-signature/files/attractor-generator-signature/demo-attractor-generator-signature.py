sigma, rho, beta = 10.0, 28.0, 8.0 / 3.0
dt = 0.01
x, y, z = 1.0, 1.0, 1.0
for _ in range(100):
    dx = sigma * (y - x)
    dy = x * (rho - z) - y
    dz = x * y - beta * z
    x += dt * dx
    y += dt * dy
    z += dt * dz
print("(x, y, z) = (" + format(x, ".6f") + ", " + format(y, ".6f") + ", " + format(z, ".6f") + ")")
