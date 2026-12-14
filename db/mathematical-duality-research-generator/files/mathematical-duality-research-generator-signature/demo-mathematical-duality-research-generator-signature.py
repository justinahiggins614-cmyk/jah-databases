U=[0, 1, 2, 3, 4]; A=[0, 1]; B=[1, 2]
us,aset,bset=set(U),set(A),set(B)
left=len(us-(aset|bset)); right=len((us-aset)&(us-bset))
print('De Morgan duality: the complement of the union has ' + str(left) + ' elements and the intersection of the complements has ' + str(right) + ' elements for the sets ' + str(A) + ' and ' + str(B) + ' in the universe ' + str(U))
