"""Demo program for the Reading Speed Calculator Database (reading-speed-calculator-signature).
Run: python3 demo-reading-speed-calculator-signature.py
The calculator computes from the numbers given.
"""
# reading-speed-calculator-signature record 1: What A Reading Speed Calculator Is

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
    _v = inp.get("words")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The words must be a whole number from zero to one million."}
    words = int(_v)
    _v = inp.get("minutes")
    if not _is_num(_v) or _v < 1 or _v > 100000:
        return {"error": "The minutes must be a number from one to one hundred thousand."}
    minutes = _v
    _v = inp.get("pages")
    if not _is_whole(_v) or _v < 1 or _v > 100000:
        return {"error": "The pages must be a whole number from one to one hundred thousand."}
    pages = int(_v)
    words_per_minute = _r5(_div0(words, minutes))
    words_per_page = _r5(_div0(words, pages))
    minutes_per_page = _r5(_div0(minutes, pages))
    hours = _r5(minutes / 60)
    return {"words": words, "minutes": minutes, "pages": pages, "words_per_minute": words_per_minute, "words_per_page": words_per_page, "minutes_per_page": minutes_per_page, "hours": hours}

def _inputs_phrase(inp):
    return f"words {_fmt(inp.get("words"))}, minutes {_fmt(inp.get("minutes"))}, pages {_fmt(inp.get("pages"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    words = inp.get("words")
    minutes = inp.get("minutes")
    pages = inp.get("pages")
    return f"The words per minute are the words over the minutes, which is {_fmt(res['words_per_minute'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    words = inp.get("words")
    minutes = inp.get("minutes")
    pages = inp.get("pages")
    return [f"The words per minute are {_fmt(words)} over {_fmt(minutes)}, which is {_fmt(res['words_per_minute'])}.", f"The words per page are {_fmt(words)} over {_fmt(pages)}, which is {_fmt(res['words_per_page'])}.", f"The minutes per page are {_fmt(minutes)} over {_fmt(pages)}, which is {_fmt(res['minutes_per_page'])}."]

def alt_line(inp, res):
    words = inp.get("words")
    minutes = inp.get("minutes")
    pages = inp.get("pages")
    words_per_minute = res["words_per_minute"]
    words_per_page = res["words_per_page"]
    minutes_per_page = res["minutes_per_page"]
    hours = res["hours"]
    return f"Multiply the words per page by the pages: it gives {_fmt(res['words_per_page'] * pages)}, the words, to the nearest rounding."

def alt_agrees(inp, res):
    words = inp.get("words")
    minutes = inp.get("minutes")
    pages = inp.get("pages")
    words_per_minute = res["words_per_minute"]
    words_per_page = res["words_per_page"]
    minutes_per_page = res["minutes_per_page"]
    hours = res["hours"]
    return abs(words_per_page * pages - words) < 1

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"words per minute {_fmt(res['words_per_minute'])}", f"words per page {_fmt(res['words_per_page'])}", f"minutes per page {_fmt(res['minutes_per_page'])}", f"hours {_fmt(res['hours'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        words = rng.randrange(0, 1000001)
        minutes = rng.randrange(100, 10000001) / 100.0
        pages = rng.randrange(1, 100001)
        _r = calc_compute({"words": words, "minutes": minutes, "pages": pages})
        if "error" in _r:
            continue
        if _r["words_per_minute"] > 200:
            over += 1
    return f"100 seeded reading speed calculators: {over} with more than two hundred and {100 - over} at or under it."

inputs = {'words': 3000, 'minutes': 10, 'pages': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

