"""Demo program for the Pareto Frontier Calculator Database (pareto-frontier-calculator-signature).
Run: python3 demo-pareto-frontier-calculator-signature.py
The calculator computes from the numbers given.
"""
# pareto-frontier-calculator-signature record 1: What A Pareto Frontier Calculator Is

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
    designs = inp.get("designs")
    if not _is_whole(designs) or designs < 2 or designs > 1000:
        return {"error": "The designs must be a whole number from two to one thousand."}
    dominated = inp.get("dominated")
    if not _is_whole(dominated) or dominated < 0 or dominated > 1000:
        return {"error": "The dominated designs must be a whole number from zero to one thousand."}
    best_cost = inp.get("best_cost")
    if not _is_num(best_cost) or best_cost < 0.01 or best_cost > 100000:
        return {"error": "The best cost must be a number from one hundredth to one hundred thousand."}
    best_performance = inp.get("best_performance")
    if not _is_num(best_performance) or best_performance < 0.01 or best_performance > 100000:
        return {"error": "The best performance must be a number from one hundredth to one hundred thousand."}
    if dominated > designs:
        return {"error": "The dominated designs must not be more than the total designs."}
    frontier_count = _r5(designs - dominated)
    frontier_share_pct = _r5(frontier_count / designs * 100)
    dominated_share_pct = _r5(dominated / designs * 100)
    efficiency_ratio = _r5(best_performance / best_cost)
    return {"designs": int(designs), "dominated": int(dominated), "best_cost": best_cost, "best_performance": best_performance, "frontier_count": frontier_count, "frontier_share_pct": frontier_share_pct, "dominated_share_pct": dominated_share_pct, "efficiency_ratio": efficiency_ratio}
def _inputs_phrase(inp):
    return f"a frontier of {_fmt(inp.get('designs'))} designs with {_fmt(inp.get('dominated'))} dominated, a best cost of {_fmt(inp.get('best_cost'))} and a best performance of {_fmt(inp.get('best_performance'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The frontier count is {_fmt(inp.get('designs'))} minus {_fmt(inp.get('dominated'))}, which is {_fmt(res['frontier_count'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The frontier count is {_fmt(inp.get('designs'))} minus {_fmt(inp.get('dominated'))}, which is {_fmt(res['frontier_count'])}." , f"The frontier share is {_fmt(res['frontier_count'])} over {_fmt(inp.get('designs'))} times one hundred, which is {_fmt(res['frontier_share_pct'])}." , f"The dominated share is {_fmt(inp.get('dominated'))} over {_fmt(inp.get('designs'))} times one hundred, which is {_fmt(res['dominated_share_pct'])}." ]
def alt_line(inp, res):
    return f"Check the frontier share the other way: one hundred minus the dominated share is {_fmt(_r5(100 - res['dominated_share_pct']))}, which is the frontier share." 
def alt_agrees(inp, res):
    return abs(res["frontier_share_pct"] - _r5(100 - res["dominated_share_pct"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"frontier count {_fmt(res['frontier_count'])}", f"frontier share {_fmt(res['frontier_share_pct'])}", f"dominated share {_fmt(res['dominated_share_pct'])}", f"efficiency ratio {_fmt(res['efficiency_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'designs': 20, 'dominated': 12, 'best_cost': 100, 'best_performance': 80}
        inp2['designs'] = rng.randrange(2, 1000 + 1)
        r = calc_compute(inp2)
        if "error" not in r and r['frontier_count'] > 8.0:
            over += 1
    return f'100 seeded pareto frontier calculators: {over} above the textbook frontier count and {100 - over} at or under it.'

inputs = {'designs': 20, 'dominated': 12, 'best_cost': 100, 'best_performance': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

