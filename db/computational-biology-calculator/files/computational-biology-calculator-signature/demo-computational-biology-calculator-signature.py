"""Demo program for the Computational Biology Calculator Database (computational-biology-calculator-signature).
Run: python3 demo-computational-biology-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-biology-calculator-signature record 1: What A Computational Biology Calculator Is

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
    N0 = inp.get("N0")
    K = inp.get("K")
    r = inp.get("r")
    t = inp.get("t")
    if not _is_num(N0):
        return {"error": "The starting count must be a number."}
    if not _is_num(K):
        return {"error": "The carrying capacity must be a number."}
    if not _is_num(r):
        return {"error": "The rate must be a number."}
    if not _is_num(t):
        return {"error": "The time must be a number."}
    if N0 <= 0 or K <= 0:
        return {"error": "The starting count and the carrying capacity must both be larger than zero."}
    if r < 0 or t < 0:
        return {"error": "The rate and the time cannot be negative."}
    fac = _r5(math.exp(-r * t))
    N = _r5(K / (1 + ((K - N0) / N0) * math.exp(-r * t)))
    return {"N0": N0, "K": K, "r": r, "t": t, "population": N, "factor": fac,
            "fraction": _r5(N / K), "remaining": _r5(K - N)}

def _inputs_phrase(inp):
    return (f"A starting count of {_fmt(inp.get('N0'))}, a carrying capacity of {_fmt(inp.get('K'))}, "
            f"a rate of {_fmt(inp.get('r'))}, and a time of {_fmt(inp.get('t'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The population is the carrying capacity over one plus the gap ratio times the decay factor, "
            f"which is {_fmt(res['population'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The decay factor is the exponential of minus the rate times the time, which is {_fmt(res['factor'])}.",
            f"The population is {_fmt(res['population'])} and the fraction of the capacity is {_fmt(res['fraction'])}.",
            f"The remaining room is the capacity minus the population, which is {_fmt(res['remaining'])}."]

def alt_line(inp, res):
    return (f"Work the fraction from the population: {_fmt(res['population'])} over {_fmt(inp.get('K'))} "
            f"is {_fmt(res['fraction'])}, the fraction.")

def alt_agrees(inp, res):
    return _r5(res["population"] / res["K"]) == res["fraction"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"population {_fmt(res['population'])}",
            f"factor {_fmt(res['factor'])}",
            f"fraction {_fmt(res['fraction'])}",
            f"remaining {_fmt(res['remaining'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        N0 = rng.randrange(1, 50)
        K = 100
        r = rng.randrange(0, 10) / 10
        t = rng.randrange(1, 10)
        N = K / (1 + ((K - N0) / N0) * math.exp(-r * t))
        if N / K > 0.5:
            over += 1
    return f"100 seeded populations: {over} past half the capacity and {100 - over} at or under it."

inputs = {'N0': 10.0, 'K': 100.0, 'r': 0.5, 't': 2.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

