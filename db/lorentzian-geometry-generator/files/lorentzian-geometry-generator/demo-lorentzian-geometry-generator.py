t,x,y,z=3,0,0,0
s2=-t*t+x*x+y*y+z*z
k='timelike' if s2<0 else ('spacelike' if s2>0 else 'lightlike')
print(f'interval = {s2}, {k}')
