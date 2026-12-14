"""Demo program for the Computer Architecture Performance Calculator Database (computer-architecture-performance-calculator-signature).
Run: python3 demo-computer-architecture-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# computer-architecture-performance-calculator-signature record 1: What A Computer Architecture Performance Calculator Is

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
    clock = inp.get("clock_ghz")
    ipc = inp.get("ipc")
    cores = inp.get("cores")
    if not _is_num(clock) or clock < 0.5 or clock > 10:
        return {"error": "The clock must be a number from one half to ten."}
    if not _is_num(ipc) or ipc < 0.1 or ipc > 8:
        return {"error": "The instructions per cycle must be a number from one tenth to eight."}
    if not _is_whole(cores) or cores < 1 or cores > 1024:
        return {"error": "The cores must be a whole number from one to one thousand and twenty-four."}
    gips = _r5(clock * ipc * cores)
    per_core = _r5(clock * ipc)
    total_ghz = _r5(clock * cores)
    eff = _r5(ipc / 8 * 100)
    return {"clock_ghz": clock, "ipc": ipc, "cores": cores,
            "gips": gips, "gips_per_core": per_core,
            "total_ghz": total_ghz, "efficiency": eff}
def _inputs_phrase(inp):
    return f"a chip at {_fmt(inp.get('clock_ghz'))} gigahertz with {_fmt(inp.get('ipc'))} instructions per cycle and {_fmt(inp.get('cores'))} cores" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The giga instructions per second are {_fmt(inp.get('clock_ghz'))} times {_fmt(inp.get('ipc'))} times {_fmt(inp.get('cores'))}, which is {_fmt(res['gips'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The giga instructions per second are {_fmt(inp.get('clock_ghz'))} times {_fmt(inp.get('ipc'))} times {_fmt(inp.get('cores'))}, which is {_fmt(res['gips'])}." , f"The giga instructions per second per core are {_fmt(inp.get('clock_ghz'))} times {_fmt(inp.get('ipc'))}, which is {_fmt(res['gips_per_core'])}." , f"The total gigahertz are {_fmt(inp.get('clock_ghz'))} times {_fmt(inp.get('cores'))}, which is {_fmt(res['total_ghz'])}." ]
def alt_line(inp, res):
    return f"Check the giga instructions per second per core the other way: the giga instructions per second over the cores is {_fmt(_r5(res['gips'] / res['cores']))}, which is the giga instructions per second per core." 
def alt_agrees(inp, res):
    return abs(res["gips_per_core"] - res["gips"] / res["cores"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"giga instructions per second {_fmt(res['gips'])}", f"giga instructions per second per core {_fmt(res['gips_per_core'])}", f"total gigahertz {_fmt(res['total_ghz'])}", f"efficiency {_fmt(res['efficiency'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"clock_ghz": rng.randrange(50, 1001) / 100, "ipc": rng.randrange(10, 801) / 100, "cores": rng.randrange(1, 1025)}
        res = calc_compute(inp)
        if res["gips"] > 1000:
            over += 1
    return f'100 seeded computer architecture performance calculators: {over} over one thousand giga instructions per second and {100 - over} at or under one thousand giga instructions per second.'

inputs = {'clock_ghz': 3, 'ipc': 2, 'cores': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

