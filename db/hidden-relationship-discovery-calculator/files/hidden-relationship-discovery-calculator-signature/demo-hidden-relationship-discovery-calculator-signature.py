"""Demo program for the Hidden Relationship Discovery Calculator Database (hidden-relationship-discovery-calculator-signature).
Run: python3 demo-hidden-relationship-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# hidden-relationship-discovery-calculator-signature record 1: What A Hidden Relationship Discovery Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    pairs = inp.get("pairs")
    relationships = inp.get("relationships")
    hidden = inp.get("hidden")
    confirmed = inp.get("confirmed")
    if not _is_whole(pairs) or pairs < 2 or pairs > 10000:
        return {"error": "The pair count must be a whole number from two to ten thousand."}
    if not _is_whole(relationships) or relationships < 0 or relationships > 100000:
        return {"error": "The relationship count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(hidden) or hidden < 0 or hidden > 10000:
        return {"error": "The hidden count must be a whole number from zero to ten thousand."}
    if not _is_whole(confirmed) or confirmed < 0 or confirmed > 10000:
        return {"error": "The confirmed count must be a whole number from zero to ten thousand."}
    relationships_per_pair = _r5(inp.get("relationships") / inp.get("pairs") if inp.get("pairs") > 0 else 0)
    hidden_share = _r5(inp.get("hidden") / inp.get("relationships") * 100 if inp.get("relationships") > 0 else 0)
    confirmed_rate = _r5(inp.get("confirmed") / inp.get("hidden") * 100 if inp.get("hidden") > 0 else 0)
    total_found = _r5(inp.get("relationships") + inp.get("hidden"))
    return {"pairs": pairs, "relationships": relationships, "hidden": hidden, "confirmed": confirmed, "relationships_per_pair": relationships_per_pair, "hidden_share": hidden_share, "confirmed_rate": confirmed_rate, "total_found": total_found}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('pairs'))}, {_fmt(inp.get('relationships'))}, {_fmt(inp.get('hidden'))}, and {_fmt(inp.get('confirmed'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The relationships per pair is {_fmt(res['relationships_per_pair'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The relationships per pair are the relationships over the pairs, which is {_fmt(res['relationships_per_pair'])}." , f"The hidden share is the hidden over the relationships, times one hundred, which is {_fmt(res['hidden_share'])}." , f"The confirmed rate is the confirmed over the hidden, times one hundred, which is {_fmt(res['confirmed_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the relationships per pair times the pairs gives {_fmt(_r5(res['relationships_per_pair'] * (inp.get('pairs'))))} which is the relationship count." 
def alt_agrees(inp, res):
    return abs(_r5(res['relationships_per_pair'] * (inp.get('pairs'))) - (inp.get('relationships'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"relationships per pair {_fmt(res['relationships_per_pair'])}", f"hidden share {_fmt(res['hidden_share'])}", f"confirmed rate {_fmt(res['confirmed_rate'])}", f"total found {_fmt(res['total_found'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'pairs': rng.randrange(2, 10001), 'relationships': rng.randrange(0, 100001), 'hidden': rng.randrange(0, 10001), 'confirmed': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["relationships_per_pair"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a relationships per pair above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'pairs': 50, 'relationships': 5000, 'hidden': 200, 'confirmed': 150}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

