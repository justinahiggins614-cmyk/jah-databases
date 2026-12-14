"""Demo program for the Universal Simulation Architecture Generator Database (universal-simulation-architecture-generator-signature).
Run: python3 demo-universal-simulation-architecture-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-simulation-architecture-generator-signature record 1: What An Universal Simulation Architecture Generator Is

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
    engines = inp.get("engines")
    models = inp.get("models")
    agents = inp.get("agents")
    ticks = inp.get("ticks")
    if not _is_whole(engines) or engines < 2 or engines > 100:
        return {"error": "The engine count must be a whole number from two to one hundred."}
    if not _is_whole(models) or models < 2 or models > 10000:
        return {"error": "The model count must be a whole number from two to ten thousand."}
    if not _is_whole(agents) or agents < 2 or agents > 100000:
        return {"error": "The agent count must be a whole number from two to one hundred thousand."}
    if not _is_whole(ticks) or ticks < 2 or ticks > 100000:
        return {"error": "The tick count must be a whole number from two to one hundred thousand."}
    models_per_engine = _r5(inp.get("models") / inp.get("engines") if inp.get("engines") > 0 else 0)
    agents_per_model = _r5(inp.get("agents") / inp.get("models") if inp.get("models") > 0 else 0)
    ticks_per_agent = _r5(inp.get("ticks") / inp.get("agents") if inp.get("agents") > 0 else 0)
    total_parts = _r5(inp.get("models") + inp.get("agents"))
    return {"engines": engines, "models": models, "agents": agents, "ticks": ticks, "models_per_engine": models_per_engine, "agents_per_model": agents_per_model, "ticks_per_agent": ticks_per_agent, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('engines'))}, {_fmt(inp.get('models'))}, {_fmt(inp.get('agents'))}, and {_fmt(inp.get('ticks'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The models per engine is {_fmt(res['models_per_engine'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The models per engine are the models over the engines, which is {_fmt(res['models_per_engine'])}." , f"The agents per model are the agents over the models, which is {_fmt(res['agents_per_model'])}." , f"The ticks per agent are the ticks over the agents, which is {_fmt(res['ticks_per_agent'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the models per engine times the engines gives {_fmt(_r5(res['models_per_engine'] * (inp.get('engines'))))} which is the model count." 
def alt_agrees(inp, res):
    return abs(_r5(res['models_per_engine'] * (inp.get('engines'))) - (inp.get('models'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"models per engine {_fmt(res['models_per_engine'])}", f"agents per model {_fmt(res['agents_per_model'])}", f"ticks per agent {_fmt(res['ticks_per_agent'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'engines': rng.randrange(2, 101), 'models': rng.randrange(2, 10001), 'agents': rng.randrange(2, 100001), 'ticks': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["models_per_engine"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a models per engine above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'engines': 4, 'models': 80, 'agents': 800, 'ticks': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

