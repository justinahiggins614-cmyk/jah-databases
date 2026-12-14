dx=[1, 2, 3, 4, 5]
dy=[1, 2, 3, 4, 5]
sols=[(x,y) for x in dx for y in dy if x+y==7]
print('solutions: ' + (', '.join(f'({x}, {y})' for x, y in sols) if sols else 'none'))
