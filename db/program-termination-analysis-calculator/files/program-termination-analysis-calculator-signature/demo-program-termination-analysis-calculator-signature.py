"""Demo program for the Program Termination Analysis Calculator Database (program-termination-analysis-calculator-signature).
Run: python3 demo-program-termination-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# program-termination-analysis-calculator-signature record 1: What A Program Termination Analysis Calculator Is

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
    loops = inp.get("loops")
    variants = inp.get("variants")
    proofs = inp.get("proofs")
    timeouts = inp.get("timeouts")
    if not _is_whole(loops) or loops < 1 or loops > 10000:
        return {"error": "The loop count must be a whole number from one to ten thousand."}
    if not _is_whole(variants) or variants < 1 or variants > 10000:
        return {"error": "The variant count must be a whole number from one to ten thousand."}
    if not _is_whole(proofs) or proofs < 0 or proofs > 10000:
        return {"error": "The proof count must be a whole number from zero to ten thousand."}
    if not _is_whole(timeouts) or timeouts < 0 or timeouts > 10000:
        return {"error": "The timeout count must be a whole number from zero to ten thousand."}
    proofs_per_loop = _r5(inp.get("proofs") / inp.get("loops") if inp.get("loops") > 0 else 0)
    timeout_rate = _r5(inp.get("timeouts") / inp.get("loops") * 100 if inp.get("loops") > 0 else 0)
    proven_pct = _r5(inp.get("proofs") / inp.get("variants") * 100 if inp.get("variants") > 0 else 0)
    unproven = _r5(max(0, inp.get("variants") - inp.get("proofs")))
    return {"loops": loops, "variants": variants, "proofs": proofs, "timeouts": timeouts, "proofs_per_loop": proofs_per_loop, "timeout_rate": timeout_rate, "proven_pct": proven_pct, "unproven": unproven}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('loops'))}, {_fmt(inp.get('variants'))}, {_fmt(inp.get('proofs'))}, and {_fmt(inp.get('timeouts'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The proofs per loop is {_fmt(res['proofs_per_loop'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The proofs per loop are the proofs over the loops, which is {_fmt(res['proofs_per_loop'])}." , f"The timeout rate is the timeouts over the loops, times one hundred, which is {_fmt(res['timeout_rate'])}." , f"The proven share is the proofs over the variants, times one hundred, which is {_fmt(res['proven_pct'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the proofs per loop times the loops gives {_fmt(_r5(res['proofs_per_loop'] * (inp.get('loops'))))} which is the proof count." 
def alt_agrees(inp, res):
    return abs(_r5(res['proofs_per_loop'] * (inp.get('loops'))) - (inp.get('proofs'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"proofs per loop {_fmt(res['proofs_per_loop'])}", f"timeout rate {_fmt(res['timeout_rate'])}", f"proven share {_fmt(res['proven_pct'])}", f"unproven variants {_fmt(res['unproven'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'loops': rng.randrange(1, 10001), 'variants': rng.randrange(1, 10001), 'proofs': rng.randrange(0, 10001), 'timeouts': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["proofs_per_loop"] > 1.6:
            over += 1
    return f'100 seeded sets: {over} have a proofs per loop above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'loops': 10, 'variants': 20, 'proofs': 16, 'timeouts': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

