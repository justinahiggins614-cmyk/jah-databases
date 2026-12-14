"""Demo program for the Patent Term Calculator Database (patent-term-calculator-signature).
Run: python3 demo-patent-term-calculator-signature.py
The calculator computes from the numbers given.
"""
# patent-term-calculator-signature record 1: What A Patent Term Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("filing_year")
    if not _is_whole(_v) or _v < 1000 or _v > 5000:
        return {"error": "The filing year must be a whole number from one thousand to 5000."}
    filing_year = int(_v)
    _v = inp.get("term_years")
    if not _is_whole(_v) or _v < 1 or _v > 100:
        return {"error": "The term in years must be a whole number from one to one hundred."}
    term_years = int(_v)
    _v = inp.get("adjustment_days")
    if not _is_whole(_v) or _v < 0 or _v > 10000:
        return {"error": "The adjustment days must be a whole number from zero to ten thousand."}
    adjustment_days = int(_v)
    _v = inp.get("delay_days")
    if not _is_whole(_v) or _v < 0 or _v > 10000:
        return {"error": "The delay days must be a whole number from zero to ten thousand."}
    delay_days = int(_v)
    expiry_year = filing_year + term_years
    adjustment_net_days = adjustment_days - delay_days
    adjusted_expiry = _r5(filing_year + term_years + (adjustment_days - delay_days) / 365)
    term_remaining = term_years
    return {"filing_year": filing_year, "term_years": term_years, "adjustment_days": adjustment_days, "delay_days": delay_days, "expiry_year": expiry_year, "adjustment_net_days": adjustment_net_days, "adjusted_expiry": adjusted_expiry, "term_remaining": term_remaining}

def _inputs_phrase(inp):
    return f"filing year {_fmt(inp.get("filing_year"))}, term in years {_fmt(inp.get("term_years"))}, adjustment days {_fmt(inp.get("adjustment_days"))}, delay days {_fmt(inp.get("delay_days"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    filing_year = inp.get("filing_year")
    term_years = inp.get("term_years")
    adjustment_days = inp.get("adjustment_days")
    delay_days = inp.get("delay_days")
    return f"The expiry year is the filing year plus the term in years, which is {_fmt(res['expiry_year'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    filing_year = inp.get("filing_year")
    term_years = inp.get("term_years")
    adjustment_days = inp.get("adjustment_days")
    delay_days = inp.get("delay_days")
    return [f"The expiry year is {_fmt(filing_year)} plus {_fmt(term_years)}, which is {_fmt(res['expiry_year'])}.", f"The net adjustment days are {_fmt(adjustment_days)} minus {_fmt(delay_days)}, which is {_fmt(res['adjustment_net_days'])}.", f"The adjusted expiry is {_fmt(res['expiry_year'])} plus {_fmt(res['adjustment_net_days'])} over three hundred and sixty-five, which is {_fmt(res['adjusted_expiry'])}."]

def alt_line(inp, res):
    filing_year = inp.get("filing_year")
    term_years = inp.get("term_years")
    adjustment_days = inp.get("adjustment_days")
    delay_days = inp.get("delay_days")
    expiry_year = res["expiry_year"]
    adjustment_net_days = res["adjustment_net_days"]
    adjusted_expiry = res["adjusted_expiry"]
    term_remaining = res["term_remaining"]
    return f"Add the delay days to the net adjustment days: it gives {_fmt(res['adjustment_net_days'] + delay_days)}, the adjustment days."

def alt_agrees(inp, res):
    filing_year = inp.get("filing_year")
    term_years = inp.get("term_years")
    adjustment_days = inp.get("adjustment_days")
    delay_days = inp.get("delay_days")
    expiry_year = res["expiry_year"]
    adjustment_net_days = res["adjustment_net_days"]
    adjusted_expiry = res["adjusted_expiry"]
    term_remaining = res["term_remaining"]
    return adjustment_net_days + delay_days == adjustment_days

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expiry year {_fmt(res['expiry_year'])}", f"net adjustment days {_fmt(res['adjustment_net_days'])}", f"adjusted expiry {_fmt(res['adjusted_expiry'])}", f"term in years {_fmt(res['term_remaining'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        filing_year = rng.randrange(1000, 5001)
        term_years = rng.randrange(1, 101)
        adjustment_days = rng.randrange(0, 10001)
        delay_days = rng.randrange(0, 10001)
        _r = calc_compute({"filing_year": filing_year, "term_years": term_years, "adjustment_days": adjustment_days, "delay_days": delay_days})
        if "error" in _r:
            continue
        if _r["expiry_year"] > 2000:
            over += 1
    return f"100 seeded patent term calculators: {over} with more than two thousand and {100 - over} at or under it."

inputs = {'filing_year': 2020, 'term_years': 20, 'adjustment_days': 364, 'delay_days': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

