"""Demo program for the Knowledge Distillation Calculator Database (knowledge-distillation-calculator-signature).
Run: python3 demo-knowledge-distillation-calculator-signature.py
The calculator computes from the numbers given.
"""
# knowledge-distillation-calculator-signature record 1: What A Knowledge Distillation Calculator Is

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
    teacher_params = inp.get("teacher_params")
    if not _is_whole(teacher_params) or teacher_params < 0 or teacher_params > 1000000000:
        return {"error": "The teacher parameters must be a whole number from zero to one billion."}
    teacher_params = int(teacher_params)
    student_params = inp.get("student_params")
    if not _is_whole(student_params) or student_params < 0 or student_params > 1000000000:
        return {"error": "The student parameters must be a whole number from zero to one billion."}
    student_params = int(student_params)
    temperature = inp.get("temperature")
    if not _is_num(temperature) or temperature < 0 or temperature > 100:
        return {"error": "The temperature must be a number from zero to one hundred."}
    temperature = float(temperature)
    if student_params > teacher_params:
        return {"error": "The student parameters cannot be more than the teacher parameters."}
    compression_ratio = _r5(teacher_params / student_params) if student_params > 0 else 0.0
    student_percent = _r5(100 * student_params / teacher_params) if teacher_params > 0 else 0.0
    params_saved = teacher_params - student_params
    temp_adjusted = _r5(compression_ratio * temperature / 10)
    return {"teacher_params": teacher_params, "student_params": student_params, "temperature": temperature, "compression_ratio": compression_ratio, "student_percent": student_percent, "params_saved": params_saved, "temp_adjusted": temp_adjusted}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('teacher_params'))} teacher parameters and {_fmt(inp.get('student_params'))} student parameters at temperature {_fmt(inp.get('temperature'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The compression ratio is {_fmt(inp.get('teacher_params'))} over {_fmt(inp.get('student_params'))}, which is {_fmt(res['compression_ratio'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The compression ratio is {_fmt(inp.get('teacher_params'))} over {_fmt(inp.get('student_params'))}, which is {_fmt(res['compression_ratio'])}.",
            f"The student percent is {_fmt(inp.get('student_params'))} over {_fmt(inp.get('teacher_params'))}, times one hundred, which is {_fmt(res['student_percent'])}.",
            f"The parameters saved are {_fmt(inp.get('teacher_params'))} minus {_fmt(inp.get('student_params'))}, which is {_fmt(res['params_saved'])}."]

def alt_line(inp, res):
    return f"Work it again from the saved: the teacher parameters minus the student parameters are {_fmt(res['params_saved'])} parameters saved."

def alt_agrees(inp, res):
    return int(inp.get("teacher_params")) - int(inp.get("student_params")) == res["params_saved"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"compression ratio {_fmt(res['compression_ratio'])}",
            f"student percent {_fmt(res['student_percent'])}",
            f"parameters saved {_fmt(res['params_saved'])}",
            f"temperature adjusted {_fmt(res['temp_adjusted'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(1000, 1000001)
        s = rng.randrange(1, t + 1)
        if t / s > 2:
            over += 1
    return f"100 seeded pairs: {over} over a ratio of two and {100 - over} at or under it."

inputs = {'teacher_params': 1000000, 'student_params': 250000, 'temperature': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

