from dataclasses import dataclass, field
import math, random
G=6.67430e-11
@dataclass
class Body:
    name:str; mass:float; pos:list[float]; vel:list[float]
    def copy(self): return Body(self.name,self.mass,self.pos[:],self.vel[:])
def accelerations(bodies):
    acc=[[0.0,0.0,0.0] for _ in bodies]
    for i,a in enumerate(bodies):
        for j,b in enumerate(bodies):
            if i==j: continue
            d=[b.pos[k]-a.pos[k] for k in range(3)]; r2=sum(v*v for v in d)+1e6; r=math.sqrt(r2)
            s=G*b.mass/(r2*r)
            for k in range(3): acc[i][k]+=d[k]*s
    return acc
def step_orbits(bodies,dt):
    # RK4 sobre estado completo
    def deriv(state):
        bs=[Body(b.name,b.mass,state[i][0][:],state[i][1][:]) for i,b in enumerate(bodies)]
        acc=accelerations(bs)
        return [(state[i][1][:],acc[i]) for i in range(len(bodies))]
    def add(state,der,scale):
        return [([state[i][0][k]+der[i][0][k]*scale for k in range(3)],[state[i][1][k]+der[i][1][k]*scale for k in range(3)]) for i in range(len(state))]
    s0=[(b.pos[:],b.vel[:]) for b in bodies]
    k1=deriv(s0); k2=deriv(add(s0,k1,dt/2)); k3=deriv(add(s0,k2,dt/2)); k4=deriv(add(s0,k3,dt))
    out=[]
    for i,b in enumerate(bodies):
        pos=[s0[i][0][k]+dt/6*(k1[i][0][k]+2*k2[i][0][k]+2*k3[i][0][k]+k4[i][0][k]) for k in range(3)]
        vel=[s0[i][1][k]+dt/6*(k1[i][1][k]+2*k2[i][1][k]+2*k3[i][1][k]+k4[i][1][k]) for k in range(3)]
        out.append(Body(b.name,b.mass,pos,vel))
    return out
ELEMENTS={
 'H':{'z':1,'mass':1.008,'reactivity':.7},'O':{'z':8,'mass':15.999,'reactivity':.9},
 'C':{'z':6,'mass':12.011,'reactivity':.6},'Na':{'z':11,'mass':22.99,'reactivity':1.0},
 'Cl':{'z':17,'mass':35.45,'reactivity':.95},'Fe':{'z':26,'mass':55.845,'reactivity':.35},
 'U':{'z':92,'mass':238.03,'reactivity':.5,'radioactive':True}}
REACTIONS={frozenset(['H','O']):('H2O',-285.8),frozenset(['Na','H2O']):('NaOH+H2',-184.0),frozenset(['C','O']):('CO2',-393.5),frozenset(['Na','Cl']):('NaCl',-411.0)}
def reaction(a,b):
    key=frozenset([a,b])
    if key in REACTIONS:
        product,enthalpy=REACTIONS[key]; return {'reactants':[a,b],'product':product,'enthalpy_kj_mol':enthalpy,'exothermic':enthalpy<0}
    return {'reactants':[a,b],'product':None,'enthalpy_kj_mol':0,'exothermic':False}
@dataclass
class Agent:
    genome:dict[str,float]=field(default_factory=lambda:{'speed':.5,'sense':.5,'metabolism':.5,'curiosity':.5})
    energy:float=50.0; age:int=0
    def fitness(self,food,danger):
        return food*(0.5+self.genome['sense'])-danger*(1.2-self.genome['speed'])-self.genome['metabolism']*2+self.genome['curiosity']
def evolve_agents(agents,food,danger,seed='gen2z1'):
    rng=random.Random(seed); scored=sorted(agents,key=lambda a:a.fitness(food,danger),reverse=True)
    parents=scored[:max(2,len(scored)//3)]; children=[]
    while len(children)<len(agents):
        a,b=rng.choice(parents),rng.choice(parents); genome={}
        for k in a.genome:
            v=(a.genome[k]+b.genome[k])/2+(rng.random()-.5)*.12
            genome[k]=max(0.0,min(1.0,v))
        children.append(Agent(genome=genome,energy=50.0))
    return children
