"""Demo program for the Government Procurement Calculator Database (government-procurement-calculator-signature).
Run: python3 demo-government-procurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# government-procurement-calculator-signature record 1: What A Government Procurement Calculator Is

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
    bids = inp.get("bids")
    if not _is_whole(bids) or bids < 1 or bids > 100000:
        return {"error": "The bids must be a whole number from one to one hundred thousand."}
    bids = int(bids)
    avg_bid = inp.get("avg_bid")
    if not _is_num(avg_bid) or avg_bid < 1 or avg_bid > 10000000:
        return {"error": "The average bid must be a number from one to ten million."}
    award_pct = inp.get("award_pct")
    if not _is_num(award_pct) or award_pct < 0 or award_pct > 100:
        return {"error": "The award share must be a number from zero to one hundred."}
    total_bid_value = _r5(bids * avg_bid)
    awarded_value = _r5(total_bid_value * award_pct / 100)
    awards = _r5(bids * award_pct / 100)
    savings = _r5(total_bid_value - awarded_value)
    return {"bids": bids, "avg_bid": avg_bid, "award_pct": award_pct, "total_bid_value": total_bid_value, "awarded_value": awarded_value, "awards": awards, "savings": savings}
def _inputs_phrase(inp):
    return f"a government procurement calculator of {_fmt(inp.get('bids'))} bids, {_fmt(inp.get('avg_bid'))} amount, and {_fmt(inp.get('award_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total bid value is {_fmt(inp.get('bids'))} times {_fmt(inp.get('avg_bid'))}, which is {_fmt(res['total_bid_value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total bid value is {_fmt(inp.get('bids'))} times {_fmt(inp.get('avg_bid'))}, which is {_fmt(res['total_bid_value'])}." , f"The awarded value is {_fmt(res['total_bid_value'])} times {_fmt(inp.get('award_pct'))} over one hundred, which is {_fmt(res['awarded_value'])}." , f"The awards are {_fmt(inp.get('bids'))} times {_fmt(inp.get('award_pct'))} over one hundred, which is {_fmt(res['awards'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the awarded value plus the savings is {_fmt(_r5(res['awarded_value'] + res['savings']))}, which is the total bid value." 
def alt_agrees(inp, res):
    return abs(res["awarded_value"] + res["savings"] - res["total_bid_value"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total bid value {_fmt(res['total_bid_value'])}", f"awarded value {_fmt(res['awarded_value'])}", f"awards {_fmt(res['awards'])}", f"savings {_fmt(res['savings'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        bids = rng.randrange(1, 100001)
        avg_bid = rng.randrange(100, 1000000001) / 100
        award_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"bids": bids, "avg_bid": avg_bid, "award_pct": award_pct})
        if "error" not in res and res["total_bid_value"] > 1000000.0:
            over += 1
    return f'100 seeded government procurement calculators: {over} with total bid value over 1000000 and {100 - over} at or under it.'

inputs = {'bids': 100, 'avg_bid': 10000, 'award_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

