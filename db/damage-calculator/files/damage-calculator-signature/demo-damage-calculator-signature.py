"""Demo program for the Damage Calculator Database (damage-calculator-signature).
Run: python3 demo-damage-calculator-signature.py
The calculator computes from the numbers given.
"""
# damage-calculator-signature record 1: What A Damage Calculator Is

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
    attack = inp.get("attack")
    if not _is_whole(attack) or attack < 0 or attack > 10000:
        return {"error": "The attack must be a whole number from zero to ten thousand."}
    attack = int(attack)
    defense = inp.get("defense")
    if not _is_whole(defense) or defense < 0 or defense > 10000:
        return {"error": "The defense must be a whole number from zero to ten thousand."}
    defense = int(defense)
    bonus = inp.get("bonus")
    if not _is_whole(bonus) or bonus < 0 or bonus > 10000:
        return {"error": "The bonus must be a whole number from zero to ten thousand."}
    bonus = int(bonus)
    raw_power = attack + bonus
    damage = max(0, attack + bonus - defense)
    critical_damage = damage * 2
    damage_ratio = _r5(damage / raw_power) if raw_power > 0 else 0.0
    return {"attack": attack, "defense": defense, "bonus": bonus, "raw_power": raw_power, "damage": damage, "critical_damage": critical_damage, "damage_ratio": damage_ratio}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('attack'))} attack and {_fmt(inp.get('bonus'))} bonus against {_fmt(inp.get('defense'))} defense"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The damage is {_fmt(inp.get('attack'))} plus {_fmt(inp.get('bonus'))} minus {_fmt(inp.get('defense'))}, which is {_fmt(res['damage'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The raw power is {_fmt(inp.get('attack'))} plus {_fmt(inp.get('bonus'))}, which is {_fmt(res['raw_power'])}.",
            f"The damage is the raw power minus {_fmt(inp.get('defense'))}, which is {_fmt(res['damage'])}.",
            f"The critical damage is the damage times two, which is {_fmt(res['critical_damage'])}."]

def alt_line(inp, res):
    return f"Work it again from the raw power: the raw power minus the defense is {_fmt(res['damage'])} damage."

def alt_agrees(inp, res):
    return max(0, int(inp.get("attack")) + int(inp.get("bonus")) - int(inp.get("defense"))) == res["damage"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"raw power {_fmt(res['raw_power'])}",
            f"damage {_fmt(res['damage'])}",
            f"critical damage {_fmt(res['critical_damage'])}",
            f"damage ratio {_fmt(res['damage_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 101)
        d = rng.randrange(0, 101)
        b = rng.randrange(0, 51)
        if max(0, a + b - d) > 50:
            over += 1
    return f"100 seeded hits: {over} over fifty damage and {100 - over} at or under it."

inputs = {'attack': 50, 'defense': 20, 'bonus': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

