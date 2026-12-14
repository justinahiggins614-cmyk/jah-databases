heaps=[3, 4, 5]
x=0
for h in heaps: x^=h
print(f"nim-sum = {x}, so the position is {'winning' if x else 'losing'} for the next player")
