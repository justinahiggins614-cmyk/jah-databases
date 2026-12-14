"""Demo program for the Animal Nutrition Calculator Database (animal-nutrition-calculator-signature).
Run: python3 demo-animal-nutrition-calculator-signature.py
The calculator computes from the numbers given.
"""
# animal-nutrition-calculator-signature record 1: What An Animal Nutrition Calculator Is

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
    animals = inp.get("animals")
    feed = inp.get("feed_per_animal")
    prot = inp.get("protein_pct")
    if not _is_whole(animals) or animals < 10 or animals > 10000:
        return {"error": "The animals must be a whole number from ten to ten thousand."}
    if not _is_num(feed) or feed < 0.1 or feed > 50:
        return {"error": "The feed per animal must be a number from one tenth to fifty."}
    if not _is_num(prot) or prot < 5 or prot > 40:
        return {"error": "The protein must be a number from five to forty."}
    daily = _r5(animals * feed)
    protein = _r5(daily * prot / 100)
    weekly = _r5(daily * 7)
    per_animal = _r5(feed * prot / 100)
    return {"animals": animals, "feed_per_animal": feed, "protein_pct": prot,
            "daily_feed": daily, "daily_protein": protein,
            "weekly_feed": weekly, "protein_per_animal": per_animal}
def _inputs_phrase(inp):
    return f"a herd of {_fmt(inp.get('animals'))} animals eating {_fmt(inp.get('feed_per_animal'))} kilograms a day at {_fmt(inp.get('protein_pct'))} percent protein" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The daily feed is {_fmt(inp.get('animals'))} times {_fmt(inp.get('feed_per_animal'))}, which is {_fmt(res['daily_feed'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The daily feed is {_fmt(inp.get('animals'))} times {_fmt(inp.get('feed_per_animal'))}, which is {_fmt(res['daily_feed'])}." , f"The daily protein is {_fmt(res['daily_feed'])} times {_fmt(inp.get('protein_pct'))} over one hundred, which is {_fmt(res['daily_protein'])}." , f"The weekly feed is {_fmt(res['daily_feed'])} times seven, which is {_fmt(res['weekly_feed'])}." ]
def alt_line(inp, res):
    return f"Check the daily feed the other way: the weekly feed over seven is {_fmt(_r5(res['weekly_feed'] / 7))}, which is the daily feed." 
def alt_agrees(inp, res):
    return abs(res["daily_feed"] - res["weekly_feed"] / 7) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"daily feed {_fmt(res['daily_feed'])}", f"daily protein {_fmt(res['daily_protein'])}", f"weekly feed {_fmt(res['weekly_feed'])}", f"protein per animal {_fmt(res['protein_per_animal'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"animals": rng.randrange(10, 10001), "feed_per_animal": rng.randrange(10, 5001) / 100, "protein_pct": rng.randrange(500, 4001) / 100}
        res = calc_compute(inp)
        if res["daily_feed"] > 10000:
            over += 1
    return f'100 seeded animal nutrition calculators: {over} over ten thousand kilograms of feed a day and {100 - over} at or under ten thousand kilograms of feed a day.'

inputs = {'animals': 100, 'feed_per_animal': 5, 'protein_pct': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

