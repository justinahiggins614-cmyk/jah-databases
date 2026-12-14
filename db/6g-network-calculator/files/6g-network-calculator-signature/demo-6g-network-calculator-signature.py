"""Demo program for the 6G Network Calculator Database (6g-network-calculator-signature).
Run: python3 demo-6g-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# 6g-network-calculator-signature record 1: What A 6G Network Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    freq = inp.get("frequency_ghz")
    bw = inp.get("bandwidth_mhz")
    users = inp.get("users")
    latency = inp.get("latency_ms")
    if not _is_num(freq) or freq <= 0 or freq > 300:
        return {"error": "The frequency must be a number greater than zero and no more than three hundred."}
    if not _is_num(bw) or bw <= 0 or bw > 2000:
        return {"error": "The bandwidth must be a number greater than zero and no more than two thousand."}
    if not _is_whole(users) or users < 1 or users > 1000000:
        return {"error": "The users must be a whole number from one to one million."}
    if not _is_num(latency) or latency <= 0 or latency > 100:
        return {"error": "The latency must be a number greater than zero and no more than one hundred."}
    wl = _r5(299.792458 / freq)
    capacity = _r5(bw * 3 / 100)
    per_user = _r5(capacity * 1000 / users)
    upm = _r5(users / bw)
    return {"frequency_ghz": freq, "bandwidth_mhz": bw, "users": int(users),
            "latency_ms": latency, "wavelength_mm": wl, "capacity_gbps": capacity,
            "per_user_mbps": per_user, "users_per_mhz": upm}
def _inputs_phrase(inp):
    return f"a 6g network at {_fmt(inp.get('frequency_ghz'))} gigahertz with {_fmt(inp.get('bandwidth_mhz'))} megahertz, {_fmt(inp.get('users'))} users, and {_fmt(inp.get('latency_ms'))} milliseconds of latency" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The wavelength is the speed of light over {_fmt(inp.get('frequency_ghz'))}, which is {_fmt(res['wavelength_mm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The wavelength is the speed of light over {_fmt(inp.get('frequency_ghz'))}, which is {_fmt(res['wavelength_mm'])}." , f"The capacity is {_fmt(inp.get('bandwidth_mhz'))} times three over one hundred, which is {_fmt(res['capacity_gbps'])}." , f"The per-user share is {_fmt(res['capacity_gbps'])} times a thousand over {_fmt(inp.get('users'))}, which is {_fmt(res['per_user_mbps'])}." ]
def alt_line(inp, res):
    return f"Check the share the other way: the per-user share times the users is {_fmt(_r5(res['per_user_mbps'] * res['users']))}, near the capacity times a thousand." 
def alt_agrees(inp, res):
    return abs(res["per_user_mbps"] * res["users"] - res["capacity_gbps"] * 1000) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"wavelength {_fmt(res['wavelength_mm'])}", f"capacity {_fmt(res['capacity_gbps'])}", f"per-user share {_fmt(res['per_user_mbps'])}", f"users per megahertz {_fmt(res['users_per_mhz'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 3001) / 10
        if 299.792458 / f < 10:
            over += 1
    return f'100 seeded 6g networks: {over} with a wavelength under ten millimetres and {100 - over} at or over it.'

inputs = {'frequency_ghz': 100, 'bandwidth_mhz': 1000, 'users': 10000, 'latency_ms': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

