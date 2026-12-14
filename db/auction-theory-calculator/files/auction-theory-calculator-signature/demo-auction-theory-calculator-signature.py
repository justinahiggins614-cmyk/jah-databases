"""Demo program for the Auction Theory Calculator Database (auction-theory-calculator-signature).
Run: python3 demo-auction-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# auction-theory-calculator-signature record 1: What An Auction Theory Calculator Is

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
    bidders = inp.get('bidders')
    if not _is_whole(bidders) or bidders < 2 or bidders > 1000:
        return {"error": 'The bidders must be a whole number from two to one thousand.'}
    value = inp.get('value')
    if not _is_num(value) or value < 0.1 or value > 100000:
        return {"error": 'The value must be a number from one tenth to one hundred thousand.'}
    reserve = inp.get('reserve')
    if not _is_num(reserve) or reserve < 0 or reserve > 100000:
        return {"error": 'The reserve must be a number from zero to one hundred thousand.'}
    first = _r5(value * (bidders - 1) / bidders)
    second = _r5(value * (bidders - 2) / bidders)
    surplus = _r5(value - first)
    short = _r5(max(0, reserve - first))
    return {"bidders": int(bidders), "value": value,
            "reserve": reserve, "first_price_bid": first,
            "second_price_payment": second, "winner_surplus": surplus,
            "reserve_shortfall": short}
def _inputs_phrase(inp):
    return f"an auction theory of {_fmt(inp.get('bidders'))} bidders, value {_fmt(inp.get('value'))}, and reserve {_fmt(inp.get('reserve'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The first price bid is {_fmt(inp.get('value'))} times {_fmt(inp.get('bidders') - 1)} over {_fmt(inp.get('bidders'))}, which is {_fmt(res['first_price_bid'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The first price bid is {_fmt(inp.get('value'))} times {_fmt(inp.get('bidders') - 1)} over {_fmt(inp.get('bidders'))}, which is {_fmt(res['first_price_bid'])}." , f"The second price payment is {_fmt(inp.get('value'))} times {_fmt(inp.get('bidders') - 2)} over {_fmt(inp.get('bidders'))}, which is {_fmt(res['second_price_payment'])}." , f"The winner surplus is {_fmt(inp.get('value'))} minus the first price bid, which is {_fmt(res['winner_surplus'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the first price bid plus the winner surplus is {_fmt(_r5(res['first_price_bid'] + res['winner_surplus']))}, which is the value." 
def alt_agrees(inp, res):
    return abs((res["first_price_bid"] + res["winner_surplus"]) - res["value"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"first price bid {_fmt(res['first_price_bid'])}", f"second price payment {_fmt(res['second_price_payment'])}", f"winner surplus {_fmt(res['winner_surplus'])}", f"reserve shortfall {_fmt(res['reserve_shortfall'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        bidders = rng.randrange(2, 1001)
        value = rng.randrange(10, 10000001) / 100
        reserve = rng.randrange(0, 10000001) / 100
        r = calc_compute(dict(bidders=bidders, value=value, reserve=reserve))
        if r.get('first_price_bid', 0) > 75.0:
            over += 1
    return f'100 seeded auction Theory Calculators: {over} with a first price bid over {_fmt(75.0)} and {100 - over} at or under it.'

inputs = {'bidders': 4, 'value': 100, 'reserve': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

