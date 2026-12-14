"""Demo program for the Markup Calculator Database (markup-calculator-signature).
Run: python3 demo-markup-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# markup-calculator-signature record 1: What A Markup Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
cost = 50
percent = 40
markup = cost * percent / 100
price = cost + markup
print(f"Worked example: cost {cost} and markup {percent} percent — markup ${fmt(markup)}, selling price ${fmt(price)}.")
print(f"Equation: markup = {cost} x {percent}% = {fmt(markup)}.")
