"""Demo program for the Deck Calculator Database (deck-calculator-signature).
Run: python3 demo-deck-calculator-signature.py
The calculator computes from the numbers given.
"""
# deck-calculator-signature record 1: What A Deck Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 12
width = 10
board_length = 8
area = length * width
boards = math.ceil(area / (board_length * (5.5 / 12)))
boards_with_waste = math.ceil(area / (board_length * (5.5 / 12)) + (area / (board_length * (5.5 / 12))) / 10.0)
print(f"Worked example: length {length} feet, width {width} feet and board length {board_length} feet — area {fmt(area)} square feet, boards {fmt(boards)}, boards with waste {fmt(boards_with_waste)}.")
print(f"Equation: board count = {fmt(area)} / one board = {fmt(boards)}.")
