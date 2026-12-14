beta,gamma=0.3,0.1
R0=beta/gamma; hit=1-1/R0
print(f'R0 = {R0:.4f}, herd immunity threshold = {hit*100:.2f}%')
