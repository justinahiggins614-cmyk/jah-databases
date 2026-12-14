"""Demo program for the Computational Neuroscience Calculator Database (computational-neuroscience-calculator-signature).
Run: python3 demo-computational-neuroscience-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-neuroscience-calculator-signature record 1: What A Computational Neuroscience Calculator Is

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
    v0 = inp.get("v0")
    I = inp.get("I")
    R = inp.get("R")
    tau = inp.get("tau")
    t = inp.get("t")
    if not _is_num(v0):
        return {"error": "The starting voltage must be a number."}
    if not _is_num(I):
        return {"error": "The current must be a number."}
    if not _is_num(R):
        return {"error": "The resistance must be a number."}
    if not _is_num(tau):
        return {"error": "The time constant must be a number."}
    if not _is_num(t):
        return {"error": "The time must be a number."}
    if tau <= 0:
        return {"error": "The time constant must be larger than zero."}
    if t < 0:
        return {"error": "The time cannot be negative."}
    steady = _r5(I * R)
    dec = _r5(math.exp(-t / tau))
    V = _r5(steady + (v0 - steady) * math.exp(-t / tau))
    return {"v0": v0, "I": I, "R": R, "tau": tau, "t": t,
            "voltage": V, "decay": dec, "steady_state": steady, "tau_out": tau}

def _inputs_phrase(inp):
    return (f"A starting voltage of {_fmt(inp.get('v0'))}, a current of {_fmt(inp.get('I'))}, "
            f"a resistance of {_fmt(inp.get('R'))}, a time constant of {_fmt(inp.get('tau'))}, "
            f"and a time of {_fmt(inp.get('t'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The voltage is the steady state plus the starting gap times the decay, "
            f"which is {_fmt(res['voltage'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The steady state is the current times the resistance, which is {_fmt(res['steady_state'])}.",
            f"The decay is the exponential of minus the time over the time constant, which is {_fmt(res['decay'])}.",
            f"The voltage moves from the starting voltage toward the steady state, reaching {_fmt(res['voltage'])}."]

def alt_line(inp, res):
    return (f"Work the voltage straight from the inputs: {_fmt(res['steady_state'])} plus "
            f"({_fmt(inp.get('v0'))} minus {_fmt(res['steady_state'])}) times the exponential of minus "
            f"{_fmt(inp.get('t'))} over {_fmt(inp.get('tau'))} is {_fmt(res['voltage'])}, the voltage.")

def alt_agrees(inp, res):
    return _r5(res["steady_state"] + (res["v0"] - res["steady_state"]) * math.exp(-res["t"] / res["tau"])) == res["voltage"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"voltage {_fmt(res['voltage'])}",
            f"decay {_fmt(res['decay'])}",
            f"steady state {_fmt(res['steady_state'])}",
            f"time constant {_fmt(res['tau_out'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(0, 10)
        I = rng.randrange(1, 6)
        R = rng.randrange(1, 10)
        tau = rng.randrange(5, 15)
        t = rng.randrange(1, 10)
        steady = I * R
        V = steady + (v0 - steady) * math.exp(-t / tau)
        if V > steady / 2:
            over += 1
    return f"100 seeded neurons: {over} with a voltage above half the steady state and {100 - over} at or under it."

inputs = {'v0': 0.0, 'I': 2.0, 'R': 5.0, 'tau': 10.0, 't': 10.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

