"""Demo program for the Bacterial Population Calculator Database (bacterial-population-calculator-signature).
Run: python3 demo-bacterial-population-calculator-signature.py
The calculator computes from the numbers given.
"""
# bacterial-population-calculator-signature record 1: What A Bacterial Population Calculator Is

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
    n0 = inp.get("initial")
    k = inp.get("carrying")
    r = inp.get("rate")
    t = inp.get("time")
    if not _is_num(n0) or n0 < 0:
        return {"error": "The initial population must be a number that is not negative."}
    if not _is_num(k) or k <= 0:
        return {"error": "The carrying capacity must be a number greater than zero."}
    if not _is_num(r) or r < 0:
        return {"error": "The growth rate must be a number that is not negative."}
    if not _is_num(t) or t < 0:
        return {"error": "The time must be a number that is not negative."}
    if n0 == 0:
        return {"initial": n0, "carrying": k, "rate": r, "time": t,
                "population": 0.0, "fraction_of_carrying": 0.0, "remaining": _r5(k)}
    pop = _r5(k / (1 + ((k - n0) / n0) * math.exp(-r * t)))
    return {"initial": n0, "carrying": k, "rate": r, "time": t,
            "population": pop,
            "fraction_of_carrying": _r5(pop / k),
            "remaining": _r5(k - pop)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('initial'))} cells with a carrying capacity of {_fmt(inp.get('carrying'))}, "
            f"a rate of {_fmt(inp.get('rate'))}, and a time of {_fmt(inp.get('time'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The population is {_fmt(inp.get('carrying'))} over one plus the headroom over the initial "
            f"times the decay, which is {_fmt(res['population'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The population is {_fmt(inp.get('carrying'))} over one plus the headroom over the initial times the decay, which is {_fmt(res['population'])}.",
            f"The fraction of carrying is the population over {_fmt(inp.get('carrying'))}, which is {_fmt(res['fraction_of_carrying'])}.",
            f"The remaining is {_fmt(inp.get('carrying'))} minus the population, which is {_fmt(res['remaining'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the population plus the remaining is "
            f"{_fmt(res['population'])} plus {_fmt(res['remaining'])}, which is "
            f"{_fmt(_r5(res['population'] + res['remaining']))}, the carrying capacity.")

def alt_agrees(inp, res):
    return _r5(res["population"] + res["remaining"]) == inp.get("carrying")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"population {_fmt(res['population'])}",
            f"fraction of carrying {_fmt(res['fraction_of_carrying'])}",
            f"remaining {_fmt(res['remaining'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n0 = rng.randrange(100, 1000)
        k = n0 + rng.randrange(100, 1000)
        r = (rng.randrange(10, 100)) / 100
        t = rng.randrange(1, 10)
        pop = k / (1 + ((k - n0) / n0) * math.exp(-r * t))
        if pop / k > 0.5:
            over += 1
    return f"100 seeded cultures: {over} with a population above half the carrying capacity and {100 - over} at or under it."

inputs = {'initial': 100, 'carrying': 1000, 'rate': 0.5, 'time': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

