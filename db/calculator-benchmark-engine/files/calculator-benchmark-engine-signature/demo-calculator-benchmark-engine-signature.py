"""Demo program for the Calculator Benchmark Engine Database (calculator-benchmark-engine-signature).
Run: python3 demo-calculator-benchmark-engine-signature.py
The calculator computes from the numbers given.
"""
# calculator-benchmark-engine-signature record 1: What A Calculator Benchmark Engine Is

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
    tests = inp.get("tests")
    systems = inp.get("systems")
    seconds = inp.get("seconds")
    runs = inp.get("runs")
    if not _is_whole(inp.get("tests")) or inp.get("tests") < 1 or inp.get("tests") > 10000:
        return {"error": "The test count must be a whole number from one to ten thousand."}
    if not _is_whole(inp.get("systems")) or inp.get("systems") < 1 or inp.get("systems") > 100:
        return {"error": "The system count must be a whole number from one to one hundred."}
    if not _is_whole(inp.get("seconds")) or inp.get("seconds") < 1 or inp.get("seconds") > 3600:
        return {"error": "The second count must be a whole number from one to three thousand six hundred."}
    if not _is_whole(inp.get("runs")) or inp.get("runs") < 1 or inp.get("runs") > 1000:
        return {"error": "The run count must be a whole number from one to one thousand."}
    total = _r5(tests * systems)
    per_c = _r5(total / seconds)
    per_d = _r5(total / runs)
    combined = _r5(seconds * runs)
    return {"tests": tests, "systems": systems, "seconds": seconds, "runs": runs, "total": total, "per_c": per_c, "per_d": per_d, "combined": combined}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('tests'))}, {_fmt(inp.get('systems'))}, {_fmt(inp.get('seconds'))}, and {_fmt(inp.get('runs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The system tests per second is {_fmt(res['per_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('tests'))} times {_fmt(inp.get('systems'))}, which is {_fmt(res['total'])}." , f"The system tests per second is the total over {_fmt(inp.get('seconds'))}, which is {_fmt(res['per_c'])}." , f"The system tests per run is the total over {_fmt(inp.get('runs'))}, which is {_fmt(res['per_d'])}." ]
def alt_line(inp, res):
    return f"Check the system tests per second the other way: the total over {_fmt(inp.get('seconds'))} is {_fmt(_r5(res['total'] / inp.get('seconds')))}, which is the system tests per second." 
def alt_agrees(inp, res):
    return abs(res["per_c"] - res["total"] / res["seconds"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"system tests {_fmt(res['total'])}", f"system tests per second {_fmt(res['per_c'])}", f"system tests per run {_fmt(res['per_d'])}", f"run seconds {_fmt(res['combined'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"tests": rng.randrange(1, 10001), "systems": rng.randrange(1, 101), "seconds": rng.randrange(1, 3601), "runs": rng.randrange(1, 1001)}
        res = calc_compute(inp)
        if res["total"] > 1000:
            over += 1
    return f'100 seeded calculator benchmark engines: {over} over one thousand in total and {100 - over} at or under one thousand in total.'

inputs = {'tests': 10, 'systems': 4, 'seconds': 8, 'runs': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

