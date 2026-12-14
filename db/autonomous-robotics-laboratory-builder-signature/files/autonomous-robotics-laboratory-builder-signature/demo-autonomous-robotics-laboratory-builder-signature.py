"""Demo program for the Autonomous Robotics Laboratory Builder Database (autonomous-robotics-laboratory-builder-signature).
Run: python3 demo-autonomous-robotics-laboratory-builder-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
def _fmt_sig(v):
    return "%.6g" % v
def _harmonic(omega, x0, v0, dt, steps):
    x = x0
    v = v0
    series_x = []
    series_v = []
    for h in range(steps):
        series_x.append(x)
        series_v.append(v)
        acc = -omega * omega * x
        v = v + acc * dt
        x = x + v * dt
    return series_x, series_v
omega = 1.7000000000000002
omega_squared = omega * omega
starting = 0.5
step_size = 0.05
steps = 50
series_x, series_v = _harmonic(omega, starting, 0, step_size, steps)
print("frequency:", _fmt(omega))
print("frequency squared:", _fmt(omega_squared))
print("starting angle:", _fmt(starting))
print("step size:", _fmt(step_size))
print("steps:", steps)
print("final angle:", _fmt_sig(series_x[-1]))
print("final angular velocity:", _fmt(series_v[-1]))
print("final value:", _fmt_sig(series_x[-1]))
print("error bound: 5e-07")
