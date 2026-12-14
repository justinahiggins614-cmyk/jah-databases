a,b,c=1,2,7
p1=(c+a-b)//2; p2=(c+b-a)//2
print('the Shapley value of the 2-player game with v({1}) = ' + str(a) + ', v({2}) = ' + str(b) + ' and v({1, 2}) = ' + str(c) + ' is (' + str(p1) + ', ' + str(p2) + ')')
