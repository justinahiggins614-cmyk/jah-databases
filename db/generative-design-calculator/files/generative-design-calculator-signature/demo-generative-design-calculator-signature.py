"""Demo program for the Generative Design Calculator Database (generative-design-calculator-signature).
Run: python3 demo-generative-design-calculator-signature.py
The calculator computes from the numbers given.
"""
# generative-design-calculator-signature record 1: What A Generative Design Calculator Is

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

def calc_compute(inp):
    iterations = inp.get("iterations")
    candidates = inp.get("candidates_per_iteration")
    keep = inp.get("keep_fraction")
    if not _is_whole(iterations) or iterations < 1 or iterations > 1000:
        return {"error": "The iterations must be a whole number from one to one thousand."}
    if not _is_whole(candidates) or candidates < 1 or candidates > 10000:
        return {"error": "The candidates per iteration must be a whole number from one to ten thousand."}
    if not _is_num(keep) or keep < 0.01 or keep > 1:
        return {"error": "The keep fraction must be a number from one hundredth to one."}
    iterations = int(iterations)
    candidates = int(candidates)
    total = _r5(iterations * candidates)
    kept_iter = _r5(candidates * keep)
    final = _r5(iterations * kept_iter)
    ratio = _r5(final / total)
    return {"iterations": iterations, "candidates_per_iteration": candidates,
            "keep_fraction": _r5(keep), "total_candidates": total,
            "kept_per_iteration": kept_iter, "final_kept": final, "kept_ratio": ratio}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('iterations'))} iterations of {_fmt(inp.get('candidates_per_iteration'))} candidates "
            f"with a keep fraction of {_fmt(inp.get('keep_fraction'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total candidates are the iterations times the candidates per iteration, which is "
            f"{_fmt(res['iterations'])} times {_fmt(res['candidates_per_iteration'])}, which is "
            f"{_fmt(res['total_candidates'])} candidates.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total candidates are {_fmt(inp.get('iterations'))} times {_fmt(inp.get('candidates_per_iteration'))}, which is {_fmt(res['total_candidates'])} candidates.",
            f"The kept per iteration are {_fmt(inp.get('candidates_per_iteration'))} times {_fmt(inp.get('keep_fraction'))}, which is {_fmt(res['kept_per_iteration'])} candidates.",
            f"The final kept are {_fmt(inp.get('iterations'))} times {_fmt(res['kept_per_iteration'])}, which is {_fmt(res['final_kept'])} candidates."]

def alt_line(inp, res):
    return (f"Work it from the iterations: {_fmt(res['iterations'])} times {_fmt(res['candidates_per_iteration'])} "
            f"is {_fmt(res['total_candidates'])}, the total candidates.")

def alt_agrees(inp, res):
    return _r5(res["iterations"] * res["candidates_per_iteration"]) == res["total_candidates"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total candidates {_fmt(res['total_candidates'])}",
            f"kept per iteration {_fmt(res['kept_per_iteration'])}",
            f"final kept {_fmt(res['final_kept'])}",
            f"kept ratio {_fmt(res['kept_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        iterations = rng.randrange(1, 21)
        candidates = rng.randrange(10, 101)
        keep = rng.randrange(10, 91) / 100.0
        final = _r5(iterations * _r5(candidates * keep))
        if final > 500:
            over += 1
    return f"100 seeded runs: {over} with a final kept over five hundred and {100 - over} at or under it."

inputs = {'iterations': 10, 'candidates_per_iteration': 20, 'keep_fraction': 0.25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

