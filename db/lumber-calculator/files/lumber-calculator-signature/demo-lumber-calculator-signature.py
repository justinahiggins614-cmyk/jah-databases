"""Demo program for the Lumber Calculator Database (lumber-calculator-signature).
Run: python3 demo-lumber-calculator-signature.py
The calculator computes from the numbers given.
"""
# lumber-calculator-signature record 1: What A Lumber Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 8
width = 6
thickness = 2
boards = 10
board_feet_each = thickness * width * length / 12.0
board_feet_total = board_feet_each * boards
print(f"Worked example: length {length} feet, width {width} inches, thickness {thickness} inches and {boards} boards — board feet for one board {fmt(board_feet_each)}, total board feet {fmt(board_feet_total)}.")
print(f"Equation: board feet = {thickness} x {width} x {length} / 12 = {fmt(board_feet_each)}.")
