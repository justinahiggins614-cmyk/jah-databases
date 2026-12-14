"""Demo program for the Forensic Accounting Calculator Database (forensic-accounting-calculator-signature).
Run: python3 demo-forensic-accounting-calculator-signature.py
The calculator computes from the numbers given.
"""
# forensic-accounting-calculator-signature record 1: What A Forensic Accounting Calculator Is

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
    transactions = inp.get("transactions")
    if not _is_whole(transactions) or transactions < 1 or transactions > 1000000:
        return {"error": "The transactions must be a whole number from one to one million."}
    flagged = inp.get("flagged")
    if not _is_whole(flagged) or flagged < 0 or flagged > 10000:
        return {"error": "The flagged transactions must be a whole number from zero to ten thousand."}
    amount = inp.get("amount")
    if not _is_num(amount) or amount < 100 or amount > 10000000:
        return {"error": "The amount must be a number from one hundred to ten million."}
    if flagged > transactions:
        return {"error": "The flagged transactions must not exceed the transactions."}
    fr = _r5(flagged / transactions)
    fp = _r5(fr * 100)
    fv = _r5(amount * fr)
    cv = _r5(amount - fv)
    return {"transactions": int(transactions), "flagged": int(flagged), "amount": amount, "flag_rate": fr, "flag_pct": fp, "flagged_value": fv, "clean_value": cv}
def _inputs_phrase(inp):
    return f"a book of {_fmt(inp.get('transactions'))} transactions with {_fmt(inp.get('flagged'))} flagged and an amount of {_fmt(inp.get('amount'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The flag rate is {_fmt(inp.get('flagged'))} over {_fmt(inp.get('transactions'))}, which is {_fmt(res['flag_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The flag rate is {_fmt(inp.get('flagged'))} over {_fmt(inp.get('transactions'))}, which is {_fmt(res['flag_rate'])}." , f"The flag percent is the flag rate times one hundred, which is {_fmt(res['flag_pct'])}." , f"The flagged value is {_fmt(inp.get('amount'))} times {_fmt(res['flag_rate'])}, which is {_fmt(res['flagged_value'])}." ]
def alt_line(inp, res):
    return f"Check the amount the other way: the flagged value plus the clean value is {_fmt(_r5(res['flagged_value'] + res['clean_value']))}, which is the amount." 
def alt_agrees(inp, res):
    return abs((res["flagged_value"] + res["clean_value"]) - res["amount"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"flag rate {_fmt(res['flag_rate'])}", f"flag percent {_fmt(res['flag_pct'])}", f"flagged value {_fmt(res['flagged_value'])}", f"clean value {_fmt(res['clean_value'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1, 1000001)
        f = rng.randrange(0, min(t, 10000) + 1)
        if f / t > 0.025:
            over += 1
    return f'100 seeded books: {over} with a flag rate over two and one half percent and {100 - over} at or under it.'

inputs = {'transactions': 10000, 'flagged': 250, 'amount': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

