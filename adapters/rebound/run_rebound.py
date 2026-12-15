#!/usr/bin/env python3
"""Adaptador REBOUND real: JSON stdin -> JSON stdout. Proceso externo aislado por GPL-3.0."""
import json, sys
import rebound
def main():
    data=json.load(sys.stdin)
    sim=rebound.Simulation(); sim.units=('AU','yr','Msun'); sim.integrator=data.get('integrator','ias15')
    for b in data['bodies']:
        if 'a' in b: sim.add(m=b['mass_msun'],a=b['a'],e=b.get('e',0),inc=b.get('inc',0))
        else: sim.add(m=b['mass_msun'],x=b['x'],y=b['y'],z=b.get('z',0),vx=b['vx'],vy=b['vy'],vz=b.get('vz',0))
    sim.integrate(data.get('years',1))
    out={'engine':'REBOUND','integrator':str(sim.integrator),'time_years':sim.t,'bodies':[]}
    for idx,(b,p) in enumerate(zip(data['bodies'],sim.particles)):
        a=e=None
        if idx>0:
            try:a=p.a;e=p.e
            except Exception:a=e=None
        out['bodies'].append({'name':b['name'],'x':p.x,'y':p.y,'z':p.z,'vx':p.vx,'vy':p.vy,'vz':p.vz,'a':a,'e':e})
    json.dump(out,sys.stdout,indent=2)
if __name__=='__main__': main()
