import {Tree} from './lib/tree.js';import * as THREE from 'three';import fs from 'fs';
import oak from './lib/presets/oak_medium.json';import pine from './lib/presets/pine_medium.json';import ash from './lib/presets/ash_medium.json';import aspen from './lib/presets/aspen_medium.json';import bush1 from './lib/presets/bush_1.json';import bush2 from './lib/presets/bush_2.json';import bush3 from './lib/presets/bush_3.json';
const C=o=>JSON.parse(JSON.stringify(o));
// [name, preset, bark, leaf, target height per unit scale, tweak]
const L=[
['Tree_1_A',oak,'oak','oak',5.4,o=>{o.seed=35729;o.branch.levels=2;o.branch.children={0:9,1:4};o.branch.sections={0:8,1:5,2:3};o.branch.segments={0:8,1:5,2:3};o.leaves.count=11;o.leaves.size=4.6;o.branch.start={1:.52,2:.2}}],
['Tree_1_B',oak,'oak','oak',6.0,o=>{o.seed=914;o.branch.levels=2;o.branch.children={0:10,1:4};o.branch.sections={0:9,1:5,2:3};o.branch.segments={0:8,1:5,2:3};o.leaves.count=12;o.leaves.size=4.4;o.branch.start={1:.55,2:.2}}],
['Tree_2_A',pine,'pine','pine',7.6,o=>{o.seed=4001;o.branch.sections={0:10,1:4};o.branch.segments={0:8,1:3};o.branch.children={0:58};o.leaves.count=9;o.leaves.size*=1.75}],
['Tree_2_C',pine,'pine','pine',6.6,o=>{o.seed=777;o.branch.sections={0:10,1:4};o.branch.segments={0:8,1:3};o.branch.children={0:50};o.leaves.count=9;o.leaves.size*=1.9}],
['Tree_3_A',ash,'oak','ash',5.8,o=>{o.seed=3391;o.branch.levels=2;o.branch.children={0:9,1:4};o.branch.sections={0:8,1:5,2:3};o.branch.segments={0:8,1:5,2:3};o.leaves.count=11;o.leaves.size*=2.1;o.branch.start={1:.52,2:.2}}],
['Tree_4_A',aspen,'birch','aspen',6.4,o=>{o.seed=5123;o.branch.levels=2;o.branch.children={0:11,1:4};o.branch.sections={0:8,1:4,2:3};o.branch.segments={0:7,1:4,2:3};o.leaves.count=12;o.leaves.size*=2.0}],
['Tree_Bare_1_A',oak,'oak',null,4.6,o=>{o.seed=88;o.branch.levels=2;o.branch.children={0:9,1:4};o.branch.sections={0:8,1:6,2:4};o.branch.segments={0:8,1:5,2:3};o.branch.gnarliness={0:.06,1:.2,2:.25}}],
['Tree_Bare_2_A',ash,'oak',null,5.0,o=>{o.seed=19;o.branch.levels=2;o.branch.children={0:7,1:5};o.branch.sections={0:9,1:6,2:4};o.branch.segments={0:8,1:5,2:3};o.branch.gnarliness={0:.08,1:.2,2:.2}}],
['Bush_2_A',bush1,'oak','oak',.42,o=>{o.leaves.count=Math.min(o.leaves.count,12);o.leaves.type='oak'}],
['Bush_3_A',bush2,'oak','ash',.5,o=>{o.leaves.count=Math.min(o.leaves.count,12)}],
['Bush_4_A',bush3,'oak','aspen',.38,o=>{o.leaves.count=Math.min(o.leaves.count,12)}]];
const out={};for(const[name,p,bark,leaf,H,tw]of L){const o=C(p);tw(o);const t=new Tree();t.loadFromJson(o);const g=m=>{const G=m.geometry;return{p:[...G.attributes.position.array],n:[...G.attributes.normal.array],u:[...G.attributes.uv.array],i:[...G.index.array]}};
 const b=g(t.branchesMesh),l=leaf?g(t.leavesMesh):{p:[],n:[],u:[],i:[]};out[name]={bark,leaf,H,b,l};console.log(name,'branch tris',b.i.length/3,'leaf tris',l.i.length/3,JSON.stringify(o.branch.radius),JSON.stringify(o.branch.length),o.leaves.size)}
fs.writeFileSync('/tmp/hg/trees_raw.json',JSON.stringify(out));
