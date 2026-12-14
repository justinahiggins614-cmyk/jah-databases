"""Demo program for the Evolutionary System Simulation Engine Database (evolutionary-system-simulation-engine-signature).
Run: python3 demo-evolutionary-system-simulation-engine-signature.py
The calculator computes from the numbers given.
"""
# evolutionary-system-simulation-engine-signature record 1: What An Evolutionary System Simulation Engine Is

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
    generations = inp.get("generations")
    populations = inp.get("populations")
    mutations = inp.get("mutations")
    traits = inp.get("traits")
    if not _is_whole(generations) or generations < 2 or generations > 1000:
        return {"error": "The generation count must be a whole number from two to one thousand."}
    if not _is_whole(populations) or populations < 2 or populations > 1000:
        return {"error": "The population count must be a whole number from two to one thousand."}
    if not _is_whole(mutations) or mutations < 2 or mutations > 100000:
        return {"error": "The mutation count must be a whole number from two to one hundred thousand."}
    if not _is_whole(traits) or traits < 2 or traits > 1000:
        return {"error": "The trait count must be a whole number from two to one thousand."}
    mutations_per_generation = _r5(inp.get("mutations") / inp.get("generations") if inp.get("generations") > 0 else 0)
    traits_per_population = _r5(inp.get("traits") / inp.get("populations") if inp.get("populations") > 0 else 0)
    populations_per_generation = _r5(inp.get("populations") / inp.get("generations") if inp.get("generations") > 0 else 0)
    total_changes = _r5(inp.get("mutations") + inp.get("traits"))
    return {"generations": generations, "populations": populations, "mutations": mutations, "traits": traits, "mutations_per_generation": mutations_per_generation, "traits_per_population": traits_per_population, "populations_per_generation": populations_per_generation, "total_changes": total_changes}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('generations'))}, {_fmt(inp.get('populations'))}, {_fmt(inp.get('mutations'))}, and {_fmt(inp.get('traits'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The mutations per generation is {_fmt(res['mutations_per_generation'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The mutations per generation are the mutations over the generations, which is {_fmt(res['mutations_per_generation'])}." , f"The traits per population are the traits over the populations, which is {_fmt(res['traits_per_population'])}." , f"The populations per generation are the populations over the generations, which is {_fmt(res['populations_per_generation'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the mutations per generation times the generations gives {_fmt(_r5(res['mutations_per_generation'] * (inp.get('generations'))))} which is the mutation count." 
def alt_agrees(inp, res):
    return abs(_r5(res['mutations_per_generation'] * (inp.get('generations'))) - (inp.get('mutations'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mutations per generation {_fmt(res['mutations_per_generation'])}", f"traits per population {_fmt(res['traits_per_population'])}", f"populations per generation {_fmt(res['populations_per_generation'])}", f"total changes {_fmt(res['total_changes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'generations': rng.randrange(2, 1001), 'populations': rng.randrange(2, 1001), 'mutations': rng.randrange(2, 100001), 'traits': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["mutations_per_generation"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a mutations per generation above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'generations': 100, 'populations': 20, 'mutations': 500, 'traits': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

