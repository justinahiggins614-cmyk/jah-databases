sigma, rho, beta = 10.0, 28.0, 8.0 / 3.0
dt = 0.01
x, y, z = 1.0, 1.0, 1.0
mnx, mxx, mny, mxy, mnz, mxz = x, x, y, y, z, z
for _ in range(500):
    dx = sigma * (y - x)
    dy = x * (rho - z) - y
    dz = x * y - beta * z
    x += dt * dx
    y += dt * dy
    z += dt * dz
    mnx, mxx = min(mnx, x), max(mxx, x)
    mny, mxy = min(mny, y), max(mxy, y)
    mnz, mxz = min(mnz, z), max(mxz, z)
print("x in [" + format(mnx, ".6f") + ", " + format(mxx, ".6f") + "], y in [" + format(mny, ".6f") + ", " + format(mxy, ".6f") + "], z in [" + format(mnz, ".6f") + ", " + format(mxz, ".6f") + "]")
