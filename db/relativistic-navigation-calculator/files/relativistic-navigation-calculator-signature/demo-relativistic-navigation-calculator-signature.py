"""Demo program for the Relativistic Navigation Calculator Database (relativistic-navigation-calculator-signature).
Run: python3 demo-relativistic-navigation-calculator-signature.py
The calculator computes from the numbers given.
"""
# relativistic-navigation-calculator-signature record 1: What A Relativistic Navigation Calculator Is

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
    satellites = inp.get("satellites")
    signals = inp.get("signals")
    corrections = inp.get("corrections")
    fixes = inp.get("fixes")
    if not _is_whole(satellites) or satellites < 2 or satellites > 100:
        return {"error": "The satellite count must be a whole number from two to one hundred."}
    if not _is_whole(signals) or signals < 2 or signals > 100000:
        return {"error": "The signal count must be a whole number from two to one hundred thousand."}
    if not _is_whole(corrections) or corrections < 0 or corrections > 10000:
        return {"error": "The correction count must be a whole number from zero to ten thousand."}
    if not _is_whole(fixes) or fixes < 0 or fixes > 100000:
        return {"error": "The fix count must be a whole number from zero to one hundred thousand."}
    signals_per_satellite = _r5(inp.get("signals") / inp.get("satellites") if inp.get("satellites") > 0 else 0)
    corrections_per_signal = _r5(inp.get("corrections") / inp.get("signals") if inp.get("signals") > 0 else 0)
    fix_rate = _r5(inp.get("fixes") / inp.get("signals") * 100 if inp.get("signals") > 0 else 0)
    total_counts = _r5(inp.get("satellites") + inp.get("signals"))
    return {"satellites": satellites, "signals": signals, "corrections": corrections, "fixes": fixes, "signals_per_satellite": signals_per_satellite, "corrections_per_signal": corrections_per_signal, "fix_rate": fix_rate, "total_counts": total_counts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('satellites'))}, {_fmt(inp.get('signals'))}, {_fmt(inp.get('corrections'))}, and {_fmt(inp.get('fixes'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The signals per satellite is {_fmt(res['signals_per_satellite'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The signals per satellite are the signals over the satellites, which is {_fmt(res['signals_per_satellite'])}." , f"The corrections per signal are the corrections over the signals, which is {_fmt(res['corrections_per_signal'])}." , f"The fix rate is the fixes over the signals, times one hundred, which is {_fmt(res['fix_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the signals per satellite times the satellites gives {_fmt(_r5(res['signals_per_satellite'] * (inp.get('satellites'))))} which is the signal count." 
def alt_agrees(inp, res):
    return abs(_r5(res['signals_per_satellite'] * (inp.get('satellites'))) - (inp.get('signals'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"signals per satellite {_fmt(res['signals_per_satellite'])}", f"corrections per signal {_fmt(res['corrections_per_signal'])}", f"fix rate {_fmt(res['fix_rate'])}", f"total counts {_fmt(res['total_counts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'satellites': rng.randrange(2, 101), 'signals': rng.randrange(2, 100001), 'corrections': rng.randrange(0, 10001), 'fixes': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["signals_per_satellite"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a signals per satellite above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'satellites': 10, 'signals': 10000, 'corrections': 1000, 'fixes': 9000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

