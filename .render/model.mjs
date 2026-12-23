import * as T from 'three'
import {ConvexGeometry} from 'three/addons/geometries/ConvexGeometry.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import fs from 'node:fs'
globalThis.FileReader=class{async readAsArrayBuffer(b){this.result=await b.arrayBuffer();this.onloadend()}}
let points=[]
for(let [y,r,offset,dx] of [[-1.8,.19,.1,-.18],[-1.19,.69,.45,-.11],[.48,.79,0,.03],[1.38,.56,.41,.08],[1.8,.16,.27,.23]]){
for(let j=0;j<6;j++){let a=j*Math.PI/3+offset;points.push(new T.Vector3(dx+r*Math.cos(a),y+.23*r*Math.sin(a*2),r*.79*Math.sin(a)))}
}
let geo=new ConvexGeometry(points);geo.center()
let mats=[['Mirror silver',0xeeeeee,.11],['Forged graphite',0x303136,.32],['Obsidian',0x101012,.51],['Satin steel',0xa2a4a6,.24]].map(([name,color,roughness])=>new T.MeshStandardMaterial({name,color,roughness,metalness:.94}))
for(let i=0;i<geo.attributes.position.count;i+=3)geo.addGroup(i,3,[0,1,2,0,3,2,3][i%7])
let obj=new T.Mesh(geo,mats);obj.name='Cleaved steel'
let buf=await new GLTFExporter().parseAsync(obj,{binary:true})
let check=await new GLTFLoader().parseAsync(buf,'')
console.log(buf.byteLength,new T.Box3().setFromObject(check.scene))
fs.writeFileSync('public/models/alternates/steel-hero.glb',Buffer.from(buf))
