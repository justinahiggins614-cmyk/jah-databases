"""Demo program for the Reward Optimization Calculator Database (reward-optimization-calculator-signature).
Run: python3 demo-reward-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# reward-optimization-calculator-signature record 1: What A Reward Optimization Calculator Is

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

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    baseline_reward = inp.get("baseline_reward")
    if not _is_num(baseline_reward) or baseline_reward < 0 or baseline_reward > 1000000:
        return {"error": "The baseline reward must be a number from zero to one million."}
    baseline_reward = float(baseline_reward)
    optimized_reward = inp.get("optimized_reward")
    if not _is_num(optimized_reward) or optimized_reward < 0 or optimized_reward > 1000000:
        return {"error": "The optimized reward must be a number from zero to one million."}
    optimized_reward = float(optimized_reward)
    trials = inp.get("trials")
    if not _is_whole(trials) or trials < 0 or trials > 100000:
        return {"error": "The trials must be a whole number from zero to one hundred thousand."}
    trials = int(trials)
    improvement = optimized_reward - baseline_reward
    improvement_percent = _r5(100 * improvement / baseline_reward) if baseline_reward > 0 else 0.0
    improvement_per_trial = _r5(improvement / trials) if trials > 0 else 0.0
    optimized_per_baseline = _r5(optimized_reward / baseline_reward) if baseline_reward > 0 else 0.0
    return {"baseline_reward": baseline_reward, "optimized_reward": optimized_reward, "trials": trials, "improvement": improvement, "improvement_percent": improvement_percent, "improvement_per_trial": improvement_per_trial, "optimized_per_baseline": optimized_per_baseline}

def _inputs_phrase(inp):
    return f"baseline reward {_fmt(inp.get('baseline_reward'))} and optimized reward {_fmt(inp.get('optimized_reward'))} over {_fmt(inp.get('trials'))} trials"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The improvement is {_fmt(inp.get('optimized_reward'))} minus {_fmt(inp.get('baseline_reward'))}, which is {_fmt(res['improvement'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The improvement is {_fmt(inp.get('optimized_reward'))} minus {_fmt(inp.get('baseline_reward'))}, which is {_fmt(res['improvement'])}.",
            f"The improvement percent is the improvement over {_fmt(inp.get('baseline_reward'))}, times one hundred, which is {_fmt(res['improvement_percent'])}.",
            f"The improvement per trial is the improvement over {_fmt(inp.get('trials'))}, which is {_fmt(res['improvement_per_trial'])}."]

def alt_line(inp, res):
    return f"Add them back: the baseline reward plus the improvement are {_fmt(inp.get('optimized_reward'))} optimized reward."

def alt_agrees(inp, res):
    return float(inp.get("baseline_reward")) + res["improvement"] == float(inp.get("optimized_reward"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"improvement {_fmt(res['improvement'])}",
            f"improvement percent {_fmt(res['improvement_percent'])}",
            f"improvement per trial {_fmt(res['improvement_per_trial'])}",
            f"optimized per baseline {_fmt(res['optimized_per_baseline'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(1, 101)
        o = rng.randrange(b, b + 101)
        if (o - b) * 100 // b > 50:
            over += 1
    return f"100 seeded runs: {over} over fifty percent improvement and {100 - over} at or under it."

inputs = {'baseline_reward': 50, 'optimized_reward': 80, 'trials': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

