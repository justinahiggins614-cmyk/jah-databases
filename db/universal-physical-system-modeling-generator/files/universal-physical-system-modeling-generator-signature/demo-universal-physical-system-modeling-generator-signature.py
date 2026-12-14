"""Demo program for the Universal Physical System Modeling Generator Database (universal-physical-system-modeling-generator-signature).
Run: python3 demo-universal-physical-system-modeling-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-physical-system-modeling-generator-signature record 1: What A Universal Physical System Modeling Generator Is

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
    bod = inp.get("bodies")
    for_ = inp.get("forces")
    stp = inp.get("steps")
    if not _is_whole(bod) or bod < 2 or bod > 50:
        return {"error": "The bodies must be a whole number from two to fifty."}
    if not _is_whole(for_) or for_ < 1 or for_ > 100:
        return {"error": "The forces must be a whole number from one to one hundred."}
    if not _is_whole(stp) or stp < 10 or stp > 1000:
        return {"error": "The steps must be a whole number from ten to one thousand."}
    inter = bod * (bod - 1) // 2
    total = for_ * bod
    updates = stp * bod
    per_step = _r5(total / stp)
    return {"bodies": bod, "forces": for_, "steps": stp,
            "interactions": inter, "total_force": total,
            "updates": updates, "force_per_step": per_step}
def _inputs_phrase(inp):
    return f"a system of {_fmt(inp.get('bodies'))} bodies with {_fmt(inp.get('forces'))} forces over {_fmt(inp.get('steps'))} steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The interactions are {_fmt(inp.get('bodies'))} times one less than the bodies, over two, which is {_fmt(res['interactions'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The interactions are {_fmt(inp.get('bodies'))} times {_fmt(inp.get('bodies') - 1)} over two, which is {_fmt(res['interactions'])}." , f"The total force is {_fmt(inp.get('forces'))} times {_fmt(inp.get('bodies'))}, which is {_fmt(res['total_force'])}." , f"The updates are {_fmt(inp.get('steps'))} times {_fmt(inp.get('bodies'))}, which is {_fmt(res['updates'])}." ]
def alt_line(inp, res):
    return f"Check the total force the other way: the force per step times the steps is {_fmt(_r5(res['force_per_step'] * res['steps']))}, which is the total force." 
def alt_agrees(inp, res):
    return abs(res["total_force"] - res["force_per_step"] * res["steps"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"interactions {_fmt(res['interactions'])}", f"total force {_fmt(res['total_force'])}", f"updates {_fmt(res['updates'])}", f"force per step {_fmt(res['force_per_step'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"bodies": rng.randrange(2, 51), "forces": rng.randrange(1, 101), "steps": rng.randrange(10, 1001)}
        res = calc_compute(inp)
        if res["total_force"] > 1000:
            over += 1
    return f'100 seeded universal physical system modeling generators: {over} over one thousand in total force and {100 - over} at or under one thousand in total force.'

inputs = {'bodies': 10, 'forces': 20, 'steps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

