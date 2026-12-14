a,b,k,x,y=2,3,2,6,9
print(f'{k}*({a}, {b}) = ({k*a}, {k*b}); ({x}, {y}) multiple: {x%a==0 and (x//a)*b==y if a!=0 else (x==0 and y%b==0)}')
