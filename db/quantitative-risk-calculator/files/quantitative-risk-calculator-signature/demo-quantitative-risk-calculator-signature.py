"""Demo program for the Quantitative Risk Calculator Database (quantitative-risk-calculator-signature).
Run: python3 demo-quantitative-risk-calculator-signature.py
The calculator computes from the numbers given.
"""
# quantitative-risk-calculator-signature record 1: What A Quantitative Risk Calculator Is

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
    events = inp.get("events")
    if not _is_whole(events) or events < 1 or events > 10000:
        return {"error": "The events must be a whole number from one to ten thousand."}
    losses = inp.get("losses")
    if not _is_whole(losses) or losses < 0 or losses > 10000:
        return {"error": "The losses must be a whole number from zero to ten thousand."}
    amount = inp.get("amount")
    if not _is_num(amount) or amount < 100 or amount > 1000000:
        return {"error": "The amount must be a number from one hundred to one million."}
    if losses > events:
        return {"error": "The losses must not exceed the events."}
    lr = _r5(losses / events)
    lp = _r5(lr * 100)
    el = _r5(amount * lr)
    ret = _r5(amount - el)
    return {"events": int(events), "losses": int(losses), "amount": amount, "loss_rate": lr, "loss_pct": lp, "expected_loss": el, "retained": ret}
def _inputs_phrase(inp):
    return f"a book of {_fmt(inp.get('events'))} events with {_fmt(inp.get('losses'))} losses and an amount of {_fmt(inp.get('amount'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The expected loss is {_fmt(inp.get('amount'))} times {_fmt(res['loss_rate'])}, which is {_fmt(res['expected_loss'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The loss rate is {_fmt(inp.get('losses'))} over {_fmt(inp.get('events'))}, which is {_fmt(res['loss_rate'])}." , f"The loss percent is the loss rate times one hundred, which is {_fmt(res['loss_pct'])}." , f"The expected loss is {_fmt(inp.get('amount'))} times {_fmt(res['loss_rate'])}, which is {_fmt(res['expected_loss'])}." ]
def alt_line(inp, res):
    return f"Check the amount the other way: the expected loss plus the retained are {_fmt(_r5(res['expected_loss'] + res['retained']))}, which is the amount." 
def alt_agrees(inp, res):
    return abs((res["expected_loss"] + res["retained"]) - res["amount"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"loss rate {_fmt(res['loss_rate'])}", f"loss percent {_fmt(res['loss_pct'])}", f"expected loss {_fmt(res['expected_loss'])}", f"retained {_fmt(res['retained'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = rng.randrange(1, 10001)
        l = rng.randrange(0, e + 1)
        if l / e > 0.1:
            over += 1
    return f'100 seeded books: {over} with a loss rate over one tenth and {100 - over} at or under one tenth.'

inputs = {'events': 100, 'losses': 8, 'amount': 50000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

