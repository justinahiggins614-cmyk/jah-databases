"""Demo program for the Martingale Calculator Database (martingale-calculator-signature).
Run: python3 demo-martingale-calculator-signature.py
The calculator computes from the numbers given.
"""
# martingale-calculator-signature record 1: What A Martingale Calculator Is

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
    c0 = inp.get("capital")
    b = inp.get("bet")
    p = inp.get("win_chance")
    n = inp.get("rounds")
    if not _is_num(c0) or c0 < 0 or c0 > 1000000:
        return {"error": "The capital must be a number from zero to one million."}
    if not _is_num(b) or b <= 0 or b > 10000:
        return {"error": "The bet must be a number greater than zero and no more than ten thousand."}
    if not _is_num(p) or p < 0 or p > 1:
        return {"error": "The win chance must be a number from zero to one."}
    if not _is_whole(n) or n < 1 or n > 10000:
        return {"error": "The rounds must be a whole number from one to ten thousand."}
    gain = _r5(n * b * (2 * p - 1))
    expc = _r5(c0 + gain)
    var = _r5(n * b * b * 4 * p * (1 - p))
    std = _r5(math.sqrt(var))
    return {"capital": c0, "bet": b, "win_chance": p, "rounds": int(n),
            "expected_capital": expc, "variance": var, "std_dev": std, "expected_gain": gain}
def _inputs_phrase(inp):
    return f"a game of {_fmt(inp.get('rounds'))} rounds with capital {_fmt(inp.get('capital'))}, bet {_fmt(inp.get('bet'))}, and win chance {_fmt(inp.get('win_chance'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The expected gain is the rounds times the bet times twice the win chance minus one, which is {_fmt(res['expected_gain'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected gain is the rounds times the bet times twice the win chance minus one, which is {_fmt(res['expected_gain'])}." , f"The expected capital is the capital plus the expected gain, which is {_fmt(res['expected_capital'])}." , f"The variance is the rounds times the bet squared times four times the win chance times one minus the win chance, which is {_fmt(res['variance'])}." ]
def alt_line(inp, res):
    return f"Check the expected capital the other way: the capital plus the expected gain is {_fmt(_r5(res['capital'] + res['expected_gain']))}, which is the expected capital." 
def alt_agrees(inp, res):
    return abs(res["expected_capital"] - _r5(res["capital"] + res["expected_gain"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected capital {_fmt(res['expected_capital'])}", f"variance {_fmt(res['variance'])}", f"standard deviation {_fmt(res['std_dev'])}", f"expected gain {_fmt(res['expected_gain'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(0, 101) / 100
        if 10 * 10 * (2 * p - 1) > 0:
            over += 1
    return f'100 seeded games: {over} end ahead and {100 - over} end behind or level.'

inputs = {'capital': 100, 'bet': 10, 'win_chance': 0.5, 'rounds': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

