"""Demo program for the Universal Simulation Generator Database (universal-simulation-generator-signature).
Run: python3 demo-universal-simulation-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-simulation-generator-signature record 1: What An Universal Simulation Generator Is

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
    simulations = inp.get("simulations")
    models = inp.get("models")
    steps = inp.get("steps")
    agents = inp.get("agents")
    if not _is_whole(simulations) or simulations < 2 or simulations > 1000:
        return {"error": "The simulation count must be a whole number from two to one thousand."}
    if not _is_whole(models) or models < 2 or models > 10000:
        return {"error": "The model count must be a whole number from two to ten thousand."}
    if not _is_whole(steps) or steps < 2 or steps > 1000000:
        return {"error": "The step count must be a whole number from two to one million."}
    if not _is_whole(agents) or agents < 2 or agents > 100000:
        return {"error": "The agent count must be a whole number from two to one hundred thousand."}
    models_per_simulation = _r5(inp.get("models") / inp.get("simulations") if inp.get("simulations") > 0 else 0)
    steps_per_model = _r5(inp.get("steps") / inp.get("models") if inp.get("models") > 0 else 0)
    agents_per_simulation = _r5(inp.get("agents") / inp.get("simulations") if inp.get("simulations") > 0 else 0)
    total_work = _r5(inp.get("steps") + inp.get("agents"))
    return {"simulations": simulations, "models": models, "steps": steps, "agents": agents, "models_per_simulation": models_per_simulation, "steps_per_model": steps_per_model, "agents_per_simulation": agents_per_simulation, "total_work": total_work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('simulations'))}, {_fmt(inp.get('models'))}, {_fmt(inp.get('steps'))}, and {_fmt(inp.get('agents'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The models per simulation is {_fmt(res['models_per_simulation'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The models per simulation are the models over the simulations, which is {_fmt(res['models_per_simulation'])}." , f"The steps per model are the steps over the models, which is {_fmt(res['steps_per_model'])}." , f"The agents per simulation are the agents over the simulations, which is {_fmt(res['agents_per_simulation'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the models per simulation times the simulations gives {_fmt(_r5(res['models_per_simulation'] * (inp.get('simulations'))))} which is the model count." 
def alt_agrees(inp, res):
    return abs(_r5(res['models_per_simulation'] * (inp.get('simulations'))) - (inp.get('models'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"models per simulation {_fmt(res['models_per_simulation'])}", f"steps per model {_fmt(res['steps_per_model'])}", f"agents per simulation {_fmt(res['agents_per_simulation'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'simulations': rng.randrange(2, 1001), 'models': rng.randrange(2, 10001), 'steps': rng.randrange(2, 1000001), 'agents': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["models_per_simulation"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a models per simulation above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'simulations': 10, 'models': 100, 'steps': 10000, 'agents': 500}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

