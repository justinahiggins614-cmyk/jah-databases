"""Demo program for the Insurance Reserve Calculator Database (insurance-reserve-calculator-signature).
Run: python3 demo-insurance-reserve-calculator-signature.py
The calculator computes from the numbers given.
"""
# insurance-reserve-calculator-signature record 1: What An Insurance Reserve Calculator Is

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
    pv_future_benefits = inp.get("pv_future_benefits")
    if not _is_num(pv_future_benefits) or pv_future_benefits < 0.01 or pv_future_benefits > 100000000:
        return {"error": "The present value of future benefits must be a number from one hundredth to one hundred million."}
    pv_future_premiums = inp.get("pv_future_premiums")
    if not _is_num(pv_future_premiums) or pv_future_premiums < 0 or pv_future_premiums > 100000000:
        return {"error": "The present value of future premiums must be a number from zero to one hundred million."}
    expenses_reserve = inp.get("expenses_reserve")
    if not _is_num(expenses_reserve) or expenses_reserve < 0 or expenses_reserve > 100000000:
        return {"error": "The expenses reserve must be a number from zero to one hundred million."}
    net_reserve = _r5(pv_future_benefits - pv_future_premiums)
    gross_reserve = _r5(net_reserve + expenses_reserve)
    reserve_ratio = _r5(net_reserve / pv_future_benefits * 100)
    premium_offset_pct = _r5(pv_future_premiums / pv_future_benefits * 100)
    return {"pv_future_benefits": pv_future_benefits, "pv_future_premiums": pv_future_premiums, "expenses_reserve": expenses_reserve, "net_reserve": net_reserve, "gross_reserve": gross_reserve, "reserve_ratio": reserve_ratio, "premium_offset_pct": premium_offset_pct}
def _inputs_phrase(inp):
    return f"an insurance reserve with future benefits of {_fmt(inp.get('pv_future_benefits'))}, future premiums of {_fmt(inp.get('pv_future_premiums'))} and an expenses reserve of {_fmt(inp.get('expenses_reserve'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The net reserve is {_fmt(inp.get('pv_future_benefits'))} minus {_fmt(inp.get('pv_future_premiums'))}, which is {_fmt(res['net_reserve'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The net reserve is {_fmt(inp.get('pv_future_benefits'))} minus {_fmt(inp.get('pv_future_premiums'))}, which is {_fmt(res['net_reserve'])}." , f"The gross reserve is {_fmt(res['net_reserve'])} plus {_fmt(inp.get('expenses_reserve'))}, which is {_fmt(res['gross_reserve'])}." , f"The reserve ratio is {_fmt(res['net_reserve'])} over {_fmt(inp.get('pv_future_benefits'))} times one hundred, which is {_fmt(res['reserve_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the net reserve the other way: the gross reserve minus the expenses reserve is {_fmt(_r5(res['gross_reserve'] - inp['expenses_reserve']))}, which is the net reserve." 
def alt_agrees(inp, res):
    return abs(res["net_reserve"] - _r5(res["gross_reserve"] - inp["expenses_reserve"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"net reserve {_fmt(res['net_reserve'])}", f"gross reserve {_fmt(res['gross_reserve'])}", f"reserve ratio {_fmt(res['reserve_ratio'])}", f"premium offset {_fmt(res['premium_offset_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'pv_future_benefits': 500000, 'pv_future_premiums': 400000, 'expenses_reserve': 20000}
        inp2['pv_future_benefits'] = rng.randrange(1, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['net_reserve'] > 100000.0:
            over += 1
    return f'100 seeded insurance reserve calculators: {over} above the textbook net reserve and {100 - over} at or under it.'

inputs = {'pv_future_benefits': 500000, 'pv_future_premiums': 400000, 'expenses_reserve': 20000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

