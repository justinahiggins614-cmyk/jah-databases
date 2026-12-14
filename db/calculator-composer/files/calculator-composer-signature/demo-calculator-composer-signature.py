"""Demo program for the Calculator Composer Database (calculator-composer-signature).
Run: python3 demo-calculator-composer-signature.py
The calculator computes from the numbers given.
"""
# calculator-composer-signature record 1: What A Calculator Composer Is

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
    themes = inp.get("themes")
    variations = inp.get("variations")
    players = inp.get("players")
    rehearsals = inp.get("rehearsals")
    if not _is_whole(inp.get("themes")) or inp.get("themes") < 1 or inp.get("themes") > 500:
        return {"error": "The theme count must be a whole number from one to five hundred."}
    if not _is_whole(inp.get("variations")) or inp.get("variations") < 1 or inp.get("variations") > 200:
        return {"error": "The variation count must be a whole number from one to two hundred."}
    if not _is_whole(inp.get("players")) or inp.get("players") < 1 or inp.get("players") > 100:
        return {"error": "The player count must be a whole number from one to one hundred."}
    if not _is_whole(inp.get("rehearsals")) or inp.get("rehearsals") < 1 or inp.get("rehearsals") > 365:
        return {"error": "The rehearsal count must be a whole number from one to three hundred and sixty-five."}
    total = _r5(themes * variations)
    per_c = _r5(total / players)
    per_d = _r5(total / rehearsals)
    combined = _r5(players * rehearsals)
    return {"themes": themes, "variations": variations, "players": players, "rehearsals": rehearsals, "total": total, "per_c": per_c, "per_d": per_d, "combined": combined}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('themes'))}, {_fmt(inp.get('variations'))}, {_fmt(inp.get('players'))}, and {_fmt(inp.get('rehearsals'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The composed arrangements per player is {_fmt(res['per_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('themes'))} times {_fmt(inp.get('variations'))}, which is {_fmt(res['total'])}." , f"The composed arrangements per player is the total over {_fmt(inp.get('players'))}, which is {_fmt(res['per_c'])}." , f"The composed arrangements per rehearsal is the total over {_fmt(inp.get('rehearsals'))}, which is {_fmt(res['per_d'])}." ]
def alt_line(inp, res):
    return f"Check the composed arrangements per player the other way: the total over {_fmt(inp.get('players'))} is {_fmt(_r5(res['total'] / inp.get('players')))}, which is the composed arrangements per player." 
def alt_agrees(inp, res):
    return abs(res["per_c"] - res["total"] / res["players"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"composed arrangements {_fmt(res['total'])}", f"composed arrangements per player {_fmt(res['per_c'])}", f"composed arrangements per rehearsal {_fmt(res['per_d'])}", f"player rehearsals {_fmt(res['combined'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"themes": rng.randrange(1, 501), "variations": rng.randrange(1, 201), "players": rng.randrange(1, 101), "rehearsals": rng.randrange(1, 366)}
        res = calc_compute(inp)
        if res["total"] > 1000:
            over += 1
    return f'100 seeded calculator composers: {over} over one thousand in total and {100 - over} at or under one thousand in total.'

inputs = {'themes': 10, 'variations': 4, 'players': 8, 'rehearsals': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

