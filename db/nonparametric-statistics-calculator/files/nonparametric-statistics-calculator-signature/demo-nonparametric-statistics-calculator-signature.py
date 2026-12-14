"""Demo program for the Nonparametric Statistics Calculator Database (nonparametric-statistics-calculator-signature).
Run: python3 demo-nonparametric-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# nonparametric-statistics-calculator-signature record 1: What A Nonparametric Statistics Calculator Is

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
    samples = inp.get('samples')
    if not _is_whole(samples) or samples < 5 or samples > 10000:
        return {"error": 'The samples must be a whole number from five to ten thousand.'}
    groups = inp.get('groups')
    if not _is_whole(groups) or groups < 2 or groups > 100:
        return {"error": 'The groups must be a whole number from two to one hundred.'}
    rank_sum = inp.get('rank_sum')
    if not _is_whole(rank_sum) or rank_sum < 1 or rank_sum > 1000000:
        return {"error": 'The rank sum must be a whole number from one to one million.'}
    mean = _r5(rank_sum / samples)
    per = _r5(rank_sum / groups)
    hstat = _r5(12 * rank_sum / (samples * (samples + 1)) - 3 * (groups + 1))
    med = _r5((samples + 1) / 2)
    return {"samples": int(samples), "groups": int(groups),
            "rank_sum": int(rank_sum), "mean_rank": mean,
            "rank_sum_per_group": per, "h_statistic": hstat,
            "median_rank": med}
def _inputs_phrase(inp):
    return f"a nonparametric statistics of {_fmt(inp.get('samples'))} samples, {_fmt(inp.get('groups'))} groups, and rank sum {_fmt(inp.get('rank_sum'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mean rank is {_fmt(inp.get('rank_sum'))} over {_fmt(inp.get('samples'))}, which is {_fmt(res['mean_rank'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mean rank is {_fmt(inp.get('rank_sum'))} over {_fmt(inp.get('samples'))}, which is {_fmt(res['mean_rank'])}." , f"The rank sum per group is {_fmt(inp.get('rank_sum'))} over {_fmt(inp.get('groups'))}, which is {_fmt(res['rank_sum_per_group'])}." , f"The median rank is {_fmt(inp.get('samples') + 1)} over two, which is {_fmt(res['median_rank'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the mean rank times the samples is {_fmt(_r5(res['mean_rank'] * res['samples']))}, which is the rank sum." 
def alt_agrees(inp, res):
    return abs(res["mean_rank"] * res["samples"] - res["rank_sum"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mean rank {_fmt(res['mean_rank'])}", f"rank sum per group {_fmt(res['rank_sum_per_group'])}", f"h statistic {_fmt(res['h_statistic'])}", f"median rank {_fmt(res['median_rank'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        samples = rng.randrange(5, 10001)
        groups = rng.randrange(2, 101)
        rank_sum = rng.randrange(1, 1000001)
        r = calc_compute(dict(samples=samples, groups=groups, rank_sum=rank_sum))
        if r.get('mean_rank', 0) > 10.5:
            over += 1
    return f'100 seeded nonparametric Statistics Calculators: {over} with a mean rank over {_fmt(10.5)} and {100 - over} at or under it.'

inputs = {'samples': 20, 'groups': 4, 'rank_sum': 210}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

