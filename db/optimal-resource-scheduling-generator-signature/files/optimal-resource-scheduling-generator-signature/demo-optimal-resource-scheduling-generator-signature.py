jobs=[3, 1, 4, 2, 2]; m=2
n=len(jobs); best=None; bestassign=None
for c in range(m**n):
    a=[(c//m**(n-1-j))%m for j in range(n)]
    loads=[0]*m; assign=[[] for _ in range(m)]
    for j,v in enumerate(a): loads[v]+=jobs[j]; assign[v].append(jobs[j])
    M=max(loads)
    if best is None or M<best: best=M; bestassign=assign
print(f"schedule of jobs {jobs} on {m} machines has minimum makespan {best} with assignment {bestassign}")
