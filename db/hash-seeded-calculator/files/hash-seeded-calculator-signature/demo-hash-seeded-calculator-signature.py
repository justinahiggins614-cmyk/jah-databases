"""Demo program for the Hash Seeded Calculator Database (hash-seeded-calculator-signature).
Run: python3 demo-hash-seeded-calculator-signature.py
The calculator computes from the numbers given.
"""
# hash-seeded-calculator-signature record 1: What A Hash Seeded Calculator Is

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
    sed = inp.get("seed")
    drw = inp.get("draws")
    rng = inp.get("range")
    if not _is_whole(sed) or sed < 1 or sed > 999999:
        return {"error": "The seed must be a whole number from one to nine hundred ninety-nine thousand nine hundred ninety-nine."}
    if not _is_whole(drw) or drw < 1 or drw > 100:
        return {"error": "The draws must be a whole number from one to one hundred."}
    if not _is_whole(rng) or rng < 10 or rng > 1000:
        return {"error": "The range must be a whole number from ten to one thousand."}
    sed = int(sed); drw = int(drw); rng = int(rng)
    h = (sed * 1103515245 + 12345) % 2147483648
    first = h % rng + 1
    second = (h // 1000) % rng + 1
    mean = _r5((first + second) / 2)
    return {"seed": sed, "draws": drw, "range": rng,
            "hash_value": h, "first_draw": first,
            "second_draw": second, "mean": mean}
def _inputs_phrase(inp):
    return f"a draw from seed {_fmt(inp.get('seed'))} with {_fmt(inp.get('draws'))} draws over a range of {_fmt(inp.get('range'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hash value is {_fmt(inp.get('seed'))} times 1103515245 plus 12345, modulo 2147483648, which is {_fmt(res['hash_value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hash value is {_fmt(inp.get('seed'))} times 1103515245 plus 12345, modulo 2147483648, which is {_fmt(res['hash_value'])}." , f"The first draw is {_fmt(res['hash_value'])} modulo {_fmt(inp.get('range'))} plus one, which is {_fmt(res['first_draw'])}." , f"The second draw is {_fmt(res['hash_value'])} over one thousand, rounded down, modulo {_fmt(inp.get('range'))} plus one, which is {_fmt(res['second_draw'])}." ]
def alt_line(inp, res):
    return f"Check the draws the other way: the mean times two is {_fmt(_r5(res['mean'] * 2))}, which is the first draw plus the second draw." 
def alt_agrees(inp, res):
    return abs(res["first_draw"] + res["second_draw"] - res["mean"] * 2) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hash value {_fmt(res['hash_value'])}", f"first draw {_fmt(res['first_draw'])}", f"second draw {_fmt(res['second_draw'])}", f"mean {_fmt(res['mean'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"seed": rng.randrange(1, 1000000), "draws": rng.randrange(1, 101), "range": rng.randrange(10, 1001)}
        res = calc_compute(inp)
        if res["hash_value"] > 1000000:
            over += 1
    return f'100 seeded hash seeded calculators: {over} over one million in hash value and {100 - over} at or under one million in hash value.'

inputs = {'seed': 123456, 'draws': 10, 'range': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

