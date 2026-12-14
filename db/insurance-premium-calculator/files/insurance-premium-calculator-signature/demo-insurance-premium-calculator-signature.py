"""Demo program for the Insurance Premium Calculator Database (insurance-premium-calculator-signature).
Run: python3 demo-insurance-premium-calculator-signature.py
The calculator computes from the numbers given.
"""
# insurance-premium-calculator-signature record 1: What An Insurance Premium Calculator Is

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
    expected_loss = inp.get("expected_loss")
    if not _is_num(expected_loss) or expected_loss < 0.01 or expected_loss > 100000000:
        return {"error": "The expected loss must be a number from one hundredth to one hundred million."}
    expense_loading_pct = inp.get("expense_loading_pct")
    if not _is_num(expense_loading_pct) or expense_loading_pct < 0 or expense_loading_pct > 100:
        return {"error": "The expense loading in percent must be a number from zero to one hundred."}
    profit_margin_pct = inp.get("profit_margin_pct")
    if not _is_num(profit_margin_pct) or profit_margin_pct < 0 or profit_margin_pct > 100:
        return {"error": "The profit margin in percent must be a number from zero to one hundred."}
    expense_loading = _r5(expected_loss * expense_loading_pct / 100)
    profit_loading = _r5(expected_loss * profit_margin_pct / 100)
    gross_premium = _r5(expected_loss + expense_loading + profit_loading)
    premium_ratio = _r5(gross_premium / expected_loss)
    return {"expected_loss": expected_loss, "expense_loading_pct": expense_loading_pct, "profit_margin_pct": profit_margin_pct, "expense_loading": expense_loading, "profit_loading": profit_loading, "gross_premium": gross_premium, "premium_ratio": premium_ratio}
def _inputs_phrase(inp):
    return f"an insurance premium with an expected loss of {_fmt(inp.get('expected_loss'))}, an expense loading of {_fmt(inp.get('expense_loading_pct'))} percent and a profit margin of {_fmt(inp.get('profit_margin_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The gross premium is {_fmt(inp.get('expected_loss'))} plus the expense loading plus the profit loading, which is {_fmt(res['gross_premium'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expense loading is {_fmt(inp.get('expected_loss'))} times {_fmt(inp.get('expense_loading_pct'))} over one hundred, which is {_fmt(res['expense_loading'])}." , f"The profit loading is {_fmt(inp.get('expected_loss'))} times {_fmt(inp.get('profit_margin_pct'))} over one hundred, which is {_fmt(res['profit_loading'])}." , f"The gross premium is {_fmt(inp.get('expected_loss'))} plus {_fmt(res['expense_loading'])} plus {_fmt(res['profit_loading'])}, which is {_fmt(res['gross_premium'])}." ]
def alt_line(inp, res):
    return f"Check the expense loading the other way: the gross premium minus the expected loss minus the profit loading is {_fmt(_r5(res['gross_premium'] - res['expected_loss'] - res['profit_loading']))}, which is the expense loading." 
def alt_agrees(inp, res):
    return abs(res["expense_loading"] - _r5(res["gross_premium"] - res["expected_loss"] - res["profit_loading"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expense loading {_fmt(res['expense_loading'])}", f"profit loading {_fmt(res['profit_loading'])}", f"gross premium {_fmt(res['gross_premium'])}", f"premium ratio {_fmt(res['premium_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'expected_loss': 10000, 'expense_loading_pct': 20, 'profit_margin_pct': 10}
        inp2['expected_loss'] = rng.randrange(1, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['expense_loading'] > 2000.0:
            over += 1
    return f'100 seeded insurance premium calculators: {over} above the textbook expense loading and {100 - over} at or under it.'

inputs = {'expected_loss': 10000, 'expense_loading_pct': 20, 'profit_margin_pct': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

