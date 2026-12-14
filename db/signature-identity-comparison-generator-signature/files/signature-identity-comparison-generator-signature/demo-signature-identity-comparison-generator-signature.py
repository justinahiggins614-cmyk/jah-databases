a='89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d'; b='89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d'
pos=next((i+1 for i,(x,y) in enumerate(zip(a,b)) if x!=y), min(len(a),len(b))+1)
print('the two identities are identical' if a==b else f'the two identities differ at position {pos}')
