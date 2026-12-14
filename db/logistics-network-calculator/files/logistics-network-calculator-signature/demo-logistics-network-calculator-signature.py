"""Demo program for the Logistics Network Calculator Database (logistics-network-calculator-signature).
Run: python3 demo-logistics-network-calculator-signature.py
The calculator computes from the numbers given.
"""
# logistics-network-calculator-signature record 1: What A Logistics Network Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    n = inp.get("nodes")
    r = inp.get("routes")
    if not _is_whole(n) or n < 2 or n > 10000:
        return {"error": "The nodes must be a whole number from two to ten thousand."}
    if not _is_whole(r) or r < 1 or r > 1000000:
        return {"error": "The routes must be a whole number from one to one million."}
    mx = n * (n - 1) // 2
    return {"nodes": int(n), "routes": int(r),
            "max_routes": mx,
            "density": _r5(r / mx * 100),
            "avg_links": _r5(2 * r / n)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('nodes'))} nodes with {_fmt(inp.get('routes'))} routes")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The density is {_fmt(inp.get('routes'))} routes over {_fmt(res['max_routes'])} possible routes, "
            f"times one hundred, which is {_fmt(res['density'])} percent.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The most routes are {_fmt(inp.get('nodes'))} times {_fmt(int(inp.get('nodes')) - 1)}, halved, which is {_fmt(res['max_routes'])}.",
            f"The density is {_fmt(inp.get('routes'))} routes over {_fmt(res['max_routes'])} possible routes, times one hundred, which is {_fmt(res['density'])} percent.",
            f"The average links are two times {_fmt(inp.get('routes'))} over {_fmt(inp.get('nodes'))}, which is {_fmt(res['avg_links'])}."]

def alt_line(inp, res):
    return ("Work the network the other way, by taking the nodes times one less than the "
            "nodes, halved, and the most routes agree exactly.")

def alt_agrees(inp, res):
    return res["max_routes"] == int(inp.get("nodes")) * (int(inp.get("nodes")) - 1) // 2

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"most routes {_fmt(res['max_routes'])}",
            f"density {_fmt(res['density'])}",
            f"average links {_fmt(res['avg_links'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(2, 10001)
        r = rng.randrange(1, 1000001)
        res = calc_compute({"nodes": n, "routes": r})
        if "error" not in res and res["density"] > 50:
            over += 1
    return f"100 seeded networks: {over} with a density over fifty percent and {100 - over} at or under it."

inputs = {'nodes': 10, 'routes': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

