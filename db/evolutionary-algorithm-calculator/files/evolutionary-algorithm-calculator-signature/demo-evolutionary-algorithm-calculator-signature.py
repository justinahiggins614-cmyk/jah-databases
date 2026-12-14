"""Demo program for the Evolutionary Algorithm Calculator Database (evolutionary-algorithm-calculator-signature).
Run: python3 demo-evolutionary-algorithm-calculator-signature.py
The calculator computes from the numbers given.
"""
# evolutionary-algorithm-calculator-signature record 1: What An Evolutionary Algorithm Calculator Is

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

def calc_compute(inp):
    p = inp.get("population")
    best = inp.get("best_fitness")
    total = inp.get("total_fitness")
    cross = inp.get("crossover_rate")
    mut = inp.get("mutation_rate")
    if not _is_whole(p) or p < 0:
        return {"error": "The population must be a whole number that is not negative."}
    if not _is_num(best) or best < 0:
        return {"error": "The best fitness must be a number that is not negative."}
    if not _is_num(total) or total <= 0:
        return {"error": "The total fitness must be a number larger than zero."}
    if not _is_num(cross) or cross < 0 or cross > 1:
        return {"error": "The crossover rate must be a number from zero to one."}
    if not _is_num(mut) or mut < 0 or mut > 1:
        return {"error": "The mutation rate must be a number from zero to one."}
    prob = _r5(best / total)
    return {"population": int(p), "best_fitness": best, "total_fitness": total,
            "crossover_rate": cross, "mutation_rate": mut,
            "selection_probability": prob,
            "expected_offspring": _r5(int(p) * prob),
            "crossover_children": _r5(int(p) * cross),
            "mutants": _r5(int(p) * mut),
            "diversity": _r5(1.0 - prob)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('population'))} in the population, best fitness "
            f"{_fmt(inp.get('best_fitness'))} of a total of {_fmt(inp.get('total_fitness'))}, "
            f"crossover {_fmt(inp.get('crossover_rate'))}, mutation {_fmt(inp.get('mutation_rate'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The selection chance is {_fmt(inp.get('best_fitness'))} over "
            f"{_fmt(inp.get('total_fitness'))}, which is {_fmt(res['selection_probability'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The selection chance is {_fmt(inp.get('best_fitness'))} over {_fmt(inp.get('total_fitness'))}, which is {_fmt(res['selection_probability'])}.",
            f"The expected offspring are {_fmt(inp.get('population'))} times {_fmt(res['selection_probability'])}, which is {_fmt(res['expected_offspring'])}.",
            f"The crossover children are {_fmt(inp.get('population'))} times {_fmt(inp.get('crossover_rate'))}, which is {_fmt(res['crossover_children'])}.",
            f"The mutants are {_fmt(inp.get('population'))} times {_fmt(inp.get('mutation_rate'))}, which is {_fmt(res['mutants'])}."]

def alt_line(inp, res):
    return (f"Work it from the expected offspring: {_fmt(res['expected_offspring'])} over "
            f"{_fmt(inp.get('population'))} is {_fmt(_r5(res['expected_offspring'] / inp.get('population')))}, the same chance.")

def alt_agrees(inp, res):
    p = inp.get("population")
    if p == 0:
        return res["expected_offspring"] == 0
    return abs(res["expected_offspring"] / p - res["selection_probability"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"selection chance {_fmt(res['selection_probability'])}",
            f"expected offspring {_fmt(res['expected_offspring'])}",
            f"crossover children {_fmt(res['crossover_children'])}",
            f"mutants {_fmt(res['mutants'])}",
            f"diversity {_fmt(res['diversity'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total = 10 + rng.randrange(0, 191)
        best = rng.randrange(0, total + 1)
        if best / total > 0.5:
            over += 1
    return f"100 seeded selections: {over} with a selection chance over 0.5 and {100 - over} at or under it."

inputs = {'population': 100, 'best_fitness': 40, 'total_fitness': 100, 'crossover_rate': 0.5, 'mutation_rate': 0.05}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

