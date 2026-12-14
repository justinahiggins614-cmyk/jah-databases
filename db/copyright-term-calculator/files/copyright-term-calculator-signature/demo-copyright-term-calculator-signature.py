"""Demo program for the Copyright Term Calculator Database (copyright-term-calculator-signature).
Run: python3 demo-copyright-term-calculator-signature.py
The calculator computes from the numbers given.
"""
# copyright-term-calculator-signature record 1: What A Copyright Term Calculator Is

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
    _v = inp.get("creation_year")
    if not _is_whole(_v) or _v < 900 or _v > 5000:
        return {"error": "The creation year must be a whole number from 900 to 5000."}
    creation_year = int(_v)
    _v = inp.get("death_year")
    if not _is_whole(_v) or _v < 900 or _v > 5000:
        return {"error": "The author death year must be a whole number from 900 to 5000."}
    death_year = int(_v)
    _v = inp.get("term_after_death")
    if not _is_whole(_v) or _v < 0 or _v > 100:
        return {"error": "The term after death must be a whole number from zero to one hundred."}
    term_after_death = int(_v)
    if death_year < creation_year:
        return {"error": "The author death year cannot be before the creation year."}
    expiry_year = death_year + term_after_death
    protection_years = expiry_year - creation_year
    years_after_death = term_after_death
    years_to_death = death_year - creation_year
    return {"creation_year": creation_year, "death_year": death_year, "term_after_death": term_after_death, "expiry_year": expiry_year, "protection_years": protection_years, "years_after_death": years_after_death, "years_to_death": years_to_death}

def _inputs_phrase(inp):
    return f"creation year {_fmt(inp.get("creation_year"))}, author death year {_fmt(inp.get("death_year"))}, term after death {_fmt(inp.get("term_after_death"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    creation_year = inp.get("creation_year")
    death_year = inp.get("death_year")
    term_after_death = inp.get("term_after_death")
    return f"The expiry year is the author death year plus the term after death, which is {_fmt(res['expiry_year'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    creation_year = inp.get("creation_year")
    death_year = inp.get("death_year")
    term_after_death = inp.get("term_after_death")
    return [f"The expiry year is {_fmt(death_year)} plus {_fmt(term_after_death)}, which is {_fmt(res['expiry_year'])}.", f"The protection years are {_fmt(res['expiry_year'])} minus {_fmt(creation_year)}, which is {_fmt(res['protection_years'])}.", f"The years to death are {_fmt(death_year)} minus {_fmt(creation_year)}, which is {_fmt(res['years_to_death'])}."]

def alt_line(inp, res):
    creation_year = inp.get("creation_year")
    death_year = inp.get("death_year")
    term_after_death = inp.get("term_after_death")
    expiry_year = res["expiry_year"]
    protection_years = res["protection_years"]
    years_after_death = res["years_after_death"]
    years_to_death = res["years_to_death"]
    return f"Add the years to death and the years after death: they give {_fmt(res['years_to_death'] + res['years_after_death'])}, the protection years."

def alt_agrees(inp, res):
    creation_year = inp.get("creation_year")
    death_year = inp.get("death_year")
    term_after_death = inp.get("term_after_death")
    expiry_year = res["expiry_year"]
    protection_years = res["protection_years"]
    years_after_death = res["years_after_death"]
    years_to_death = res["years_to_death"]
    return years_to_death + years_after_death == protection_years

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expiry year {_fmt(res['expiry_year'])}", f"protection years {_fmt(res['protection_years'])}", f"years after death {_fmt(res['years_after_death'])}", f"years to death {_fmt(res['years_to_death'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        creation_year = rng.randrange(900, 5001)
        death_year = rng.randrange(900, 5001)
        term_after_death = rng.randrange(0, 101)
        if death_year < creation_year: death_year = creation_year
        _r = calc_compute({"creation_year": creation_year, "death_year": death_year, "term_after_death": term_after_death})
        if "error" in _r:
            continue
        if _r["expiry_year"] > 2000:
            over += 1
    return f"100 seeded copyright term calculators: {over} with more than two thousand and {100 - over} at or under it."

inputs = {'creation_year': 1950, 'death_year': 1980, 'term_after_death': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

