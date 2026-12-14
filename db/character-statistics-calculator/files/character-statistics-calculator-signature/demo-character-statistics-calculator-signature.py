"""Demo program for the Character Statistics Calculator Database (character-statistics-calculator-signature).
Run: python3 demo-character-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# character-statistics-calculator-signature record 1: What A Character Statistics Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def calc_compute(inp):
    strength = inp.get("strength")
    if not _is_whole(strength) or strength < 0 or strength > 100:
        return {"error": "The strength must be a whole number from zero to one hundred."}
    strength = int(strength)
    agility = inp.get("agility")
    if not _is_whole(agility) or agility < 0 or agility > 100:
        return {"error": "The agility must be a whole number from zero to one hundred."}
    agility = int(agility)
    intelligence = inp.get("intelligence")
    if not _is_whole(intelligence) or intelligence < 0 or intelligence > 100:
        return {"error": "The intelligence must be a whole number from zero to one hundred."}
    intelligence = int(intelligence)
    total_stats = strength + agility + intelligence
    average_stat = _r5((strength + agility + intelligence) / 3)
    highest_stat = max(strength, agility, intelligence)
    lowest_stat = min(strength, agility, intelligence)
    return {"strength": strength, "agility": agility, "intelligence": intelligence, "total_stats": total_stats, "average_stat": average_stat, "highest_stat": highest_stat, "lowest_stat": lowest_stat}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('strength'))} strength, {_fmt(inp.get('agility'))} agility, and {_fmt(inp.get('intelligence'))} intelligence"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The total stats are {_fmt(inp.get('strength'))} plus {_fmt(inp.get('agility'))} plus {_fmt(inp.get('intelligence'))}, which is {_fmt(res['total_stats'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total stats are {_fmt(inp.get('strength'))} plus {_fmt(inp.get('agility'))} plus {_fmt(inp.get('intelligence'))}, which is {_fmt(res['total_stats'])}.",
            f"The average stat is the total over three, which is {_fmt(res['average_stat'])}.",
            f"The highest stat is the largest of the three, which is {_fmt(res['highest_stat'])}."]

def alt_line(inp, res):
    return f"Add them in another order: the agility plus the intelligence plus the strength are {_fmt(res['total_stats'])} in all."

def alt_agrees(inp, res):
    return int(inp.get("agility")) + int(inp.get("intelligence")) + int(inp.get("strength")) == res["total_stats"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total stats {_fmt(res['total_stats'])}",
            f"average stat {_fmt(res['average_stat'])}",
            f"highest stat {_fmt(res['highest_stat'])}",
            f"lowest stat {_fmt(res['lowest_stat'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(0, 21)
        a = rng.randrange(0, 21)
        i = rng.randrange(0, 21)
        if s + a + i > 40:
            over += 1
    return f"100 seeded characters: {over} over forty total stats and {100 - over} at or under it."

inputs = {'strength': 18, 'agility': 14, 'intelligence': 16}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

