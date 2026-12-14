"""Demo program for the Combat Simulation Calculator Database (combat-simulation-calculator-signature).
Run: python3 demo-combat-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# combat-simulation-calculator-signature record 1: What A Combat Simulation Calculator Is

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
    rounds = inp.get("rounds")
    if not _is_whole(rounds) or rounds < 1 or rounds > 1000:
        return {"error": "The rounds must be a whole number from one to one thousand."}
    rounds = int(rounds)
    hit_chance = inp.get("hit_chance")
    if not _is_whole(hit_chance) or hit_chance < 0 or hit_chance > 100:
        return {"error": "The hit chance percent must be a whole number from zero to one hundred."}
    hit_chance = int(hit_chance)
    damage_per_hit = inp.get("damage_per_hit")
    if not _is_num(damage_per_hit) or damage_per_hit < 0 or damage_per_hit > 10000:
        return {"error": "The damage per hit must be a number from zero to ten thousand."}
    damage_per_hit = float(damage_per_hit)
    expected_hits = _r5(rounds * hit_chance / 100)
    expected_damage = _r5(expected_hits * damage_per_hit)
    expected_misses = _r5(rounds - expected_hits)
    damage_per_round = _r5(expected_damage / rounds)
    return {"rounds": rounds, "hit_chance": hit_chance, "damage_per_hit": damage_per_hit, "expected_hits": expected_hits, "expected_damage": expected_damage, "expected_misses": expected_misses, "damage_per_round": damage_per_round}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('rounds'))} rounds at {_fmt(inp.get('hit_chance'))} percent hit chance and {_fmt(inp.get('damage_per_hit'))} damage per hit"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The expected hits are {_fmt(inp.get('rounds'))} rounds times {_fmt(inp.get('hit_chance'))} percent, which is {_fmt(res['expected_hits'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The expected hits are {_fmt(inp.get('rounds'))} times {_fmt(inp.get('hit_chance'))} over one hundred, which is {_fmt(res['expected_hits'])}.",
            f"The expected damage is the expected hits times {_fmt(inp.get('damage_per_hit'))}, which is {_fmt(res['expected_damage'])}.",
            f"The expected misses are {_fmt(inp.get('rounds'))} minus the expected hits, which is {_fmt(res['expected_misses'])}."]

def alt_line(inp, res):
    return f"Add them back: the expected hits plus the expected misses are {_fmt(inp.get('rounds'))} rounds in all."

def alt_agrees(inp, res):
    return abs(res["expected_hits"] + res["expected_misses"] - int(inp.get("rounds"))) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expected hits {_fmt(res['expected_hits'])}",
            f"expected damage {_fmt(res['expected_damage'])}",
            f"expected misses {_fmt(res['expected_misses'])}",
            f"damage per round {_fmt(res['damage_per_round'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 21)
        c = rng.randrange(0, 101)
        d = rng.randrange(0, 21)
        if r * c / 100 * d > 100:
            over += 1
    return f"100 seeded battles: {over} over one hundred damage and {100 - over} at or under it."

inputs = {'rounds': 20, 'hit_chance': 40, 'damage_per_hit': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

