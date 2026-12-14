"""Demo program for the Demodulation Calculator Database (demodulation-calculator-signature).
Run: python3 demo-demodulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# demodulation-calculator-signature record 1: What A Demodulation Calculator Is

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
    received = inp.get("received_symbols")
    errors = inp.get("error_symbols")
    snr = inp.get("snr_db")
    bits = inp.get("bits_per_symbol")
    if not _is_whole(received) or received < 1 or received > 1000000000:
        return {"error": "The received symbols must be a whole number from one to one billion."}
    if not _is_whole(errors) or errors < 0 or errors > received:
        return {"error": "The error symbols must be a whole number from zero to the received symbols."}
    if not _is_num(snr) or snr < -50 or snr > 50:
        return {"error": "The signal to noise must be a number from minus fifty to fifty."}
    if not _is_whole(bits) or bits < 1 or bits > 10:
        return {"error": "The bits per symbol must be a whole number from one to ten."}
    ser = _r5(errors / received)
    ber = _r5(ser / bits)
    correct = _r5(received - errors)
    acc = _r5(correct / received * 100)
    return {"received_symbols": int(received), "error_symbols": int(errors),
            "snr_db": snr, "bits_per_symbol": int(bits),
            "symbol_error_rate": ser, "bit_error_rate": ber,
            "correct_symbols": correct, "accuracy_pct": acc}
def _inputs_phrase(inp):
    return f"a demodulation of {_fmt(inp.get('received_symbols'))} symbols with {_fmt(inp.get('error_symbols'))} errors, signal to noise {_fmt(inp.get('snr_db'))}, and {_fmt(inp.get('bits_per_symbol'))} bits per symbol" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The symbol error rate is {_fmt(inp.get('error_symbols'))} over {_fmt(inp.get('received_symbols'))}, which is {_fmt(res['symbol_error_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The symbol error rate is {_fmt(inp.get('error_symbols'))} over {_fmt(inp.get('received_symbols'))}, which is {_fmt(res['symbol_error_rate'])}." , f"The bit error rate is {_fmt(res['symbol_error_rate'])} over {_fmt(inp.get('bits_per_symbol'))}, which is {_fmt(res['bit_error_rate'])}." , f"The accuracy is {_fmt(res['correct_symbols'])} over {_fmt(inp.get('received_symbols'))} times one hundred, which is {_fmt(res['accuracy_pct'])}." ]
def alt_line(inp, res):
    return f"Check the accuracy the other way: one hundred minus the symbol error rate times one hundred is {_fmt(_r5(100 - res['symbol_error_rate'] * 100))}, near the accuracy." 
def alt_agrees(inp, res):
    return abs((100 - res["symbol_error_rate"] * 100) - res["accuracy_pct"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"symbol error rate {_fmt(res['symbol_error_rate'])}", f"bit error rate {_fmt(res['bit_error_rate'])}", f"correct symbols {_fmt(res['correct_symbols'])}", f"accuracy {_fmt(res['accuracy_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 1000001)
        e = rng.randrange(0, r + 1)
        if e / r > 0.01:
            over += 1
    return f'100 seeded demodulations: {over} with a symbol error rate over one hundredth and {100 - over} at or under it.'

inputs = {'received_symbols': 10000, 'error_symbols': 50, 'snr_db': 15, 'bits_per_symbol': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

