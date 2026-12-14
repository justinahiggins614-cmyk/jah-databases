"""Demo program for the Inference Cost Calculator Database (inference-cost-calculator-signature).
Run: python3 demo-inference-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# inference-cost-calculator-signature record 1: What An Inference Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
input_tokens = 1000000
output_tokens = 500000
input_price = 5
output_price = 15
input_cost = input_tokens / 1000000 * input_price
output_cost = output_tokens / 1000000 * output_price
total_cost = input_cost + output_cost
total_tokens = input_tokens + output_tokens
cost_per_1000 = 0.0 if total_tokens == 0 else total_cost / total_tokens * 1000
print(f"Worked example: input tokens {input_tokens}, output tokens {output_tokens}, input price {input_price} per million tokens and output price {output_price} per million tokens — input cost {fmt(input_cost)}, output cost {fmt(output_cost)}, total cost {fmt(total_cost)}, total tokens {fmt(total_tokens)}, cost per thousand tokens {fmt(cost_per_1000)}.")
print(f"Equation: total cost = {input_tokens} / 1000000 x {input_price} + {output_tokens} / 1000000 x {output_price} = {fmt(total_cost)}.")
