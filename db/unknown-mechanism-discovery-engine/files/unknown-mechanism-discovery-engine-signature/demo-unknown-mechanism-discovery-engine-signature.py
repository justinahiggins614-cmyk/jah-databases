"""Demo program for the Unknown Mechanism Discovery Engine Database (unknown-mechanism-discovery-engine-signature).
Run: python3 demo-unknown-mechanism-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# unknown-mechanism-discovery-engine-signature record 1: What An Unknown Mechanism Discovery Engine Is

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
    obs = inp.get("observations")
    hyp = inp.get("hypotheses")
    tst = inp.get("tests")
    if not _is_whole(obs) or obs < 100 or obs > 10000:
        return {"error": "The observations must be a whole number from one hundred to ten thousand."}
    if not _is_whole(hyp) or hyp < 10 or hyp > 500:
        return {"error": "The hypotheses must be a whole number from ten to five hundred."}
    if not _is_whole(tst) or tst < 10 or tst > 1000:
        return {"error": "The tests must be a whole number from ten to one thousand."}
    per_obs = _r5(hyp / obs)
    per_hyp = _r5(tst / hyp)
    total = obs * hyp
    rate = _r5(hyp / obs * 100)
    return {"observations": obs, "hypotheses": hyp, "tests": tst,
            "hypotheses_per_observation": per_obs, "tests_per_hypothesis": per_hyp,
            "total_trials": total, "discovery_rate_pct": rate}
def _inputs_phrase(inp):
    return f"a study of {_fmt(inp.get('observations'))} observations with {_fmt(inp.get('hypotheses'))} hypotheses and {_fmt(inp.get('tests'))} tests" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hypotheses per observation are {_fmt(inp.get('hypotheses'))} over {_fmt(inp.get('observations'))}, which is {_fmt(res['hypotheses_per_observation'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hypotheses per observation are {_fmt(inp.get('hypotheses'))} over {_fmt(inp.get('observations'))}, which is {_fmt(res['hypotheses_per_observation'])}." , f"The tests per hypothesis are {_fmt(inp.get('tests'))} over {_fmt(inp.get('hypotheses'))}, which is {_fmt(res['tests_per_hypothesis'])}." , f"The total trials are {_fmt(inp.get('observations'))} times {_fmt(inp.get('hypotheses'))}, which is {_fmt(res['total_trials'])}." ]
def alt_line(inp, res):
    return f"Check the tests the other way: the tests per hypothesis times the hypotheses are {_fmt(_r5(res['tests_per_hypothesis'] * res['hypotheses']))}, which is the tests." 
def alt_agrees(inp, res):
    return abs(res["tests"] - res["tests_per_hypothesis"] * res["hypotheses"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hypotheses per observation {_fmt(res['hypotheses_per_observation'])}", f"tests per hypothesis {_fmt(res['tests_per_hypothesis'])}", f"total trials {_fmt(res['total_trials'])}", f"discovery rate {_fmt(res['discovery_rate_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"observations": rng.randrange(100, 10001), "hypotheses": rng.randrange(10, 501), "tests": rng.randrange(10, 1001)}
        res = calc_compute(inp)
        if res["total_trials"] > 100000:
            over += 1
    return f'100 seeded unknown mechanism discovery engines: {over} over one hundred thousand trials in total and {100 - over} at or under one hundred thousand trials in total.'

inputs = {'observations': 1000, 'hypotheses': 100, 'tests': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

