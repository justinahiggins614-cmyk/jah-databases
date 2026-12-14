P=(0, 0); Q=(1, 0); R=(0, 1)
cr=(Q[0]-P[0])*(R[1]-P[1])-(Q[1]-P[1])*(R[0]-P[0])
print('orientation = '+('counterclockwise' if cr>0 else ('clockwise' if cr<0 else 'collinear')))
