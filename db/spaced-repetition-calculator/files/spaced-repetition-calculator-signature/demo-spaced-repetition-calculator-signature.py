"""Demo program for the Spaced Repetition Calculator Database (spaced-repetition-calculator-signature).
Run: python3 demo-spaced-repetition-calculator-signature.py
The calculator computes from the numbers given.
"""
# spaced-repetition-calculator-signature record 1: What A Spaced Repetition Calculator Is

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
    _v = inp.get("initial_interval")
    if not _is_num(_v) or _v < 0 or _v > 365:
        return {"error": "The initial interval in days must be a number from zero to three hundred and sixty-five."}
    initial_interval = _v
    _v = inp.get("repetitions")
    if not _is_whole(_v) or _v < 0 or _v > 20:
        return {"error": "The repetitions must be a whole number from zero to twenty."}
    repetitions = int(_v)
    _v = inp.get("ease_factor")
    if not _is_num(_v) or _v < 1 or _v > 4:
        return {"error": "The ease factor must be a number from one to four."}
    ease_factor = _v
    growth_factor = _r5(math.pow(ease_factor, max(repetitions - 1, 0)))
    next_interval = _r5(initial_interval * growth_factor)
    interval_after_first = _r5(initial_interval * ease_factor)
    total_reviews = repetitions
    return {"initial_interval": initial_interval, "repetitions": repetitions, "ease_factor": ease_factor, "growth_factor": growth_factor, "next_interval": next_interval, "interval_after_first": interval_after_first, "total_reviews": total_reviews}

def _inputs_phrase(inp):
    return f"initial interval in days {_fmt(inp.get("initial_interval"))}, repetitions {_fmt(inp.get("repetitions"))}, ease factor {_fmt(inp.get("ease_factor"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    initial_interval = inp.get("initial_interval")
    repetitions = inp.get("repetitions")
    ease_factor = inp.get("ease_factor")
    return f"The next interval is the initial interval times the growth factor, which is {_fmt(res['next_interval'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    initial_interval = inp.get("initial_interval")
    repetitions = inp.get("repetitions")
    ease_factor = inp.get("ease_factor")
    return [f"The growth factor is {_fmt(ease_factor)} raised to {_fmt(repetitions)} minus one, which is {_fmt(res['growth_factor'])}.", f"The next interval is {_fmt(initial_interval)} times {_fmt(res['growth_factor'])}, which is {_fmt(res['next_interval'])}.", f"The interval after first is {_fmt(initial_interval)} times {_fmt(ease_factor)}, which is {_fmt(res['interval_after_first'])}."]

def alt_line(inp, res):
    initial_interval = inp.get("initial_interval")
    repetitions = inp.get("repetitions")
    ease_factor = inp.get("ease_factor")
    growth_factor = res["growth_factor"]
    next_interval = res["next_interval"]
    interval_after_first = res["interval_after_first"]
    total_reviews = res["total_reviews"]
    return f"Divide the next interval by the growth factor: it gives {_fmt(_div0(res['next_interval'], res['growth_factor']))}, the initial interval, to the nearest rounding."

def alt_agrees(inp, res):
    initial_interval = inp.get("initial_interval")
    repetitions = inp.get("repetitions")
    ease_factor = inp.get("ease_factor")
    growth_factor = res["growth_factor"]
    next_interval = res["next_interval"]
    interval_after_first = res["interval_after_first"]
    total_reviews = res["total_reviews"]
    return growth_factor == 0 or abs(_div0(next_interval, growth_factor) - initial_interval) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"growth factor {_fmt(res['growth_factor'])}", f"next interval {_fmt(res['next_interval'])}", f"interval after first {_fmt(res['interval_after_first'])}", f"total reviews {_fmt(res['total_reviews'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        initial_interval = rng.randrange(0, 36501) / 100.0
        repetitions = rng.randrange(0, 21)
        ease_factor = rng.randrange(100, 401) / 100.0
        _r = calc_compute({"initial_interval": initial_interval, "repetitions": repetitions, "ease_factor": ease_factor})
        if "error" in _r:
            continue
        if _r["next_interval"] > 5:
            over += 1
    return f"100 seeded spaced repetition calculators: {over} with more than five and {100 - over} at or under it."

inputs = {'initial_interval': 1, 'repetitions': 4, 'ease_factor': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

