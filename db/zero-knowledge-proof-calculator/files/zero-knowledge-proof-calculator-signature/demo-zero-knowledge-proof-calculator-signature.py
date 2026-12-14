"""Demo program for the Zero-Knowledge Proof Calculator Database (zero-knowledge-proof-calculator-signature).
Run: python3 demo-zero-knowledge-proof-calculator-signature.py
The calculator computes from the numbers given.
"""
# zero-knowledge-proof-calculator-signature record 1: What A Zero-Knowledge Proof Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    rounds = inp.get("rounds")
    bits = inp.get("challenge_bits")
    if not _is_whole(rounds) or rounds < 1 or rounds > 256:
        return {"error": "The rounds must be a whole number from one to two hundred and fifty-six."}
    if not _is_whole(bits) or bits < 1 or bits > 256:
        return {"error": "The challenge bits must be a whole number from one to two hundred and fifty-six."}
    rounds = int(rounds)
    bits = int(bits)
    return {"rounds": rounds, "challenge_bits": bits,
            "soundness_error": _r5(2.0 ** (-rounds)),
            "cheating_odds": 2 ** rounds,
            "proof_bits": rounds * bits,
            "proof_kb": _r5(rounds * bits / 8192)}

def _inputs_phrase(inp):
    return (f"a proof of {_fmt(inp.get('rounds'))} rounds with "
            f"{_fmt(inp.get('challenge_bits'))} challenge bits each")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The proof bits are the rounds times the challenge bits, "
            f"which is {_fmt(res['proof_bits'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The soundness error is one over two to the power of the rounds, which is {_fmt(res['soundness_error'])}.",
            f"The cheating odds are two to the power of the rounds, which is one in {_fmt(res['cheating_odds'])}.",
            f"The proof bits are the rounds times the challenge bits, which is {_fmt(res['proof_bits'])}."]

def alt_line(inp, res):
    return (f"Check the proof size the other way: the proof bits over the "
            f"challenge bits returns the rounds, exactly.")

def alt_agrees(inp, res):
    return res["proof_bits"] // res["challenge_bits"] == res["rounds"] and res["cheating_odds"] == 2 ** res["rounds"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"soundness error {_fmt(res['soundness_error'])}",
            f"cheating odds one in {_fmt(res['cheating_odds'])}",
            f"proof bits {_fmt(res['proof_bits'])}",
            f"proof size {_fmt(res['proof_kb'])} kilobytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rounds = rng.randrange(1, 257)
        bits = rng.randrange(1, 257)
        res = calc_compute({"rounds": rounds, "challenge_bits": bits})
        if "error" not in res and res["proof_bits"] > 4096:
            over += 1
    return f"100 seeded proofs: {over} with more than four thousand proof bits and {100 - over} at or under it."

inputs = {'rounds': 10, 'challenge_bits': 128}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

