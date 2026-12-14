"""Demo program for the Financial Forensics Calculator Database (financial-forensics-calculator-signature).
Run: python3 demo-financial-forensics-calculator-signature.py
The calculator computes from the numbers given.
"""
# financial-forensics-calculator-signature record 1: What A Financial Forensics Calculator Is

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
    transactions = int(transactions)
    amount_per_transaction = inp.get("amount_per_transaction")
    if not _is_num(amount_per_transaction) or amount_per_transaction < 1 or amount_per_transaction > 100000:
        return {"error": "The amount per transaction must be a number from one to one hundred thousand."}
    suspicious_pct = inp.get("suspicious_pct")
    if not _is_num(suspicious_pct) or suspicious_pct < 0 or suspicious_pct > 100:
        return {"error": "The suspicious share must be a number from zero to one hundred."}
    total_amount = _r5(transactions * amount_per_transaction)
    suspicious_amount = _r5(total_amount * suspicious_pct / 100)
    clean_amount = _r5(total_amount - suspicious_amount)
    suspicious_count = _r5(transactions * suspicious_pct / 100)
    return {"transactions": transactions, "amount_per_transaction": amount_per_transaction, "suspicious_pct": suspicious_pct, "total_amount": total_amount, "suspicious_amount": suspicious_amount, "clean_amount": clean_amount, "suspicious_count": suspicious_count}
def _inputs_phrase(inp):
    return f"a financial forensics calculator of {_fmt(inp.get('transactions'))} transactions, {_fmt(inp.get('amount_per_transaction'))} amount, and {_fmt(inp.get('suspicious_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total amount is {_fmt(inp.get('transactions'))} times {_fmt(inp.get('amount_per_transaction'))}, which is {_fmt(res['total_amount'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total amount is {_fmt(inp.get('transactions'))} times {_fmt(inp.get('amount_per_transaction'))}, which is {_fmt(res['total_amount'])}." , f"The suspicious amount is {_fmt(res['total_amount'])} times {_fmt(inp.get('suspicious_pct'))} over one hundred, which is {_fmt(res['suspicious_amount'])}." , f"The clean amount is {_fmt(res['total_amount'])} minus {_fmt(res['suspicious_amount'])}, which is {_fmt(res['clean_amount'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the suspicious plus the clean is {_fmt(_r5(res['suspicious_amount'] + res['clean_amount']))}, which is the total amount." 
def alt_agrees(inp, res):
    return abs(res["suspicious_amount"] + res["clean_amount"] - res["total_amount"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total amount {_fmt(res['total_amount'])}", f"suspicious amount {_fmt(res['suspicious_amount'])}", f"clean amount {_fmt(res['clean_amount'])}", f"suspicious count {_fmt(res['suspicious_count'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        transactions = rng.randrange(1, 1000001)
        amount_per_transaction = rng.randrange(100, 10000001) / 100
        suspicious_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"transactions": transactions, "amount_per_transaction": amount_per_transaction, "suspicious_pct": suspicious_pct})
        if "error" not in res and res["total_amount"] > 100000.0:
            over += 1
    return f'100 seeded financial forensics calculators: {over} with total amount over 100000 and {100 - over} at or under it.'

inputs = {'transactions': 1000, 'amount_per_transaction': 100, 'suspicious_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

