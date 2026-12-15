from crawl import *
import math,json,sys
def okw(t):
    if t.get('highway') not in('motorway','trunk','motorway_link','trunk_link'):return False
    return 'olectora' not in t.get('name','')
def ens_near(ll):
    for dl in (-1,0,1):
        for dn in (-1,0,1): ensure(ll[0]+dl*STEP*.6,ll[1]+dn*STEP*.6)
def ang(a,b): return math.atan2((b[1]-a[1])*math.cos(math.radians(34.5)),(b[0]-a[0]))
def dang(a,b): 
    d=(a-b+math.pi)%(2*math.pi)-math.pi; return abs(d)
def walk(wid,fwd,maxw=4000):
    path=[wid]; seen={wid}
    while len(path)<maxw:
        w=ways[path[-1]]; r=w[1]
        e=r[-1] if fwd else r[0]
        ens_near(nodes[e])
        if fwd: nx=[i for i,(t,rr) in ways.items() if okw(t) and rr[0]==e and i not in seen]
        else: nx=[i for i,(t,rr) in ways.items() if okw(t) and rr[-1]==e and i not in seen]
        if (fwd and nodes[e][1]>-58.4916) or (not fwd and nodes[e][1]<-58.7970): print('STOP at',nodes[e]); break
        if not nx: print('END at',nodes[e],w[0].get('name'),w[0].get('ref')); break
        if len(nx)>1:
            # heading entrante
            p=nodes[r[-2]] if fwd else nodes[r[1]]
            a0=ang(nodes[e],p)+math.pi if False else ang(p,nodes[e]) if fwd else ang(nodes[e],p)
            def score(i):
                rr=ways[i][1]; q=nodes[rr[min(3,len(rr)-1)]] if fwd else nodes[rr[max(len(rr)-4,0)]]
                a1=ang(nodes[e],q) if fwd else ang(q,nodes[e])
                t=ways[i][0]; pen=0 if t.get('highway') in('motorway','trunk') else 3
                return dang(a0,a1)+pen
            nx.sort(key=score)
            print('branch at',nodes[e],[(i,ways[i][0].get('name'),ways[i][0].get('ref'),ways[i][0].get('highway'),round(score(i),2)) for i in nx])
        path.append(nx[0]); seen.add(nx[0])
        if len(path)%20==0: print(len(path),nodes[e],ways[nx[0]][0].get('name'),ways[nx[0]][0].get('ref'))
    return path
if __name__=='__main__':
    which=sys.argv[1]; ens_near((-34.5236327,-58.5109665))
    P=walk('437222920',which=='f')
    pickle.dump(P,open(f'path_{which}.pkl','wb')); pickle.dump((nodes,ways),open(f'g_{which}.pkl','wb'))
    print(len(P))
