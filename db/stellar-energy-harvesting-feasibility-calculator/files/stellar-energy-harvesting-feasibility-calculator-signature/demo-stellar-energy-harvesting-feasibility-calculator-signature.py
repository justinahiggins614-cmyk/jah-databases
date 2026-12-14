"""Demo program for the Stellar Energy Harvesting Feasibility Calculator Database (stellar-energy-harvesting-feasibility-calculator-signature).
Run: python3 demo-stellar-energy-harvesting-feasibility-calculator-signature.py
The calculator computes from the numbers given.
"""
# stellar-energy-harvesting-feasibility-calculator-signature record 1: What A Stellar Energy Harvesting Feasibility Calculator Is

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
    stars = inp.get("stars")
    collectors = inp.get("collectors")
    watts = inp.get("watts")
    arrays = inp.get("arrays")
    if not _is_whole(stars) or stars < 2 or stars > 10000:
        return {"error": "The star count must be a whole number from two to ten thousand."}
    if not _is_whole(collectors) or collectors < 2 or collectors > 100000:
        return {"error": "The collector count must be a whole number from two to one hundred thousand."}
    if not _is_whole(watts) or watts < 2 or watts > 1000000:
        return {"error": "The watt count must be a whole number from two to one million."}
    if not _is_whole(arrays) or arrays < 2 or arrays > 1000:
        return {"error": "The array count must be a whole number from two to one thousand."}
    collectors_per_star = _r5(inp.get("collectors") / inp.get("stars") if inp.get("stars") > 0 else 0)
    watts_per_collector = _r5(inp.get("watts") / inp.get("collectors") if inp.get("collectors") > 0 else 0)
    arrays_per_star = _r5(inp.get("arrays") / inp.get("stars") if inp.get("stars") > 0 else 0)
    total_harvest = _r5(inp.get("watts") + inp.get("collectors"))
    return {"stars": stars, "collectors": collectors, "watts": watts, "arrays": arrays, "collectors_per_star": collectors_per_star, "watts_per_collector": watts_per_collector, "arrays_per_star": arrays_per_star, "total_harvest": total_harvest}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('stars'))}, {_fmt(inp.get('collectors'))}, {_fmt(inp.get('watts'))}, and {_fmt(inp.get('arrays'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The collectors per star is {_fmt(res['collectors_per_star'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The collectors per star are the collectors over the stars, which is {_fmt(res['collectors_per_star'])}." , f"The watts per collector are the watts over the collectors, which is {_fmt(res['watts_per_collector'])}." , f"The arrays per star are the arrays over the stars, which is {_fmt(res['arrays_per_star'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the collectors per star times the stars gives {_fmt(_r5(res['collectors_per_star'] * (inp.get('stars'))))} which is the collector count." 
def alt_agrees(inp, res):
    return abs(_r5(res['collectors_per_star'] * (inp.get('stars'))) - (inp.get('collectors'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"collectors per star {_fmt(res['collectors_per_star'])}", f"watts per collector {_fmt(res['watts_per_collector'])}", f"arrays per star {_fmt(res['arrays_per_star'])}", f"total harvest {_fmt(res['total_harvest'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'stars': rng.randrange(2, 10001), 'collectors': rng.randrange(2, 100001), 'watts': rng.randrange(2, 1000001), 'arrays': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["collectors_per_star"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a collectors per star above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'stars': 10, 'collectors': 100, 'watts': 10000, 'arrays': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

