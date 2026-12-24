const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const ctx=vm.createContext({});vm.runInContext(html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]+'\nthis.api={fixtures,ray,unpack,trace,matches,winning,flip};',ctx);
const {fixtures,unpack,winning,flip}=ctx.api;let total=0;
for(const [i,f] of fixtures.entries()){
 const l=unpack(f); const solutions=[]; for(let m=0;m<2**l.groups;m++){total++;if(winning(l,m))solutions.push(m);}
 assert.deepEqual(solutions,[f[3]],'unique solution, level '+(i+1));assert.equal(winning(l,0),false);
 assert.equal(f[3].toString(2).replaceAll('0','').length,l.par);
 for(let m=0;m<2**l.groups;m++)for(let g=0;g<l.groups;g++){assert.equal(flip(flip(m,g),g),m);assert.equal(flip(m,g)^m,1<<g);}
 const swapped={...l,targets:[l.targets[1],l.targets[0],l.targets[2]]};assert.equal(winning(swapped,f[3]),false);
 console.log('Level '+(i+1)+': unique solution, par '+l.par);
}
assert.equal(total,252); console.log('PASS: all '+total+' switch configurations, plus group flip and target-pair checks.');
