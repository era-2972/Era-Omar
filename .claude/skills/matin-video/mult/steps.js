// node steps.js data.json out.json : sample walker/fridge state for SFX
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const [,,dataF,out]=process.argv; const data=JSON.parse(fs.readFileSync(dataF,'utf8'));
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:data.vw,height:data.vh}});
 await p.goto('file://'+path.join(__dirname,data.page)); await p.evaluate(d=>window.setup(d),data);
 const R=await p.evaluate(dur=>{window.__wl=[];window.__fr=[];for(let t=0;t<dur;t+=1/15){try{window.draw(t)}catch(e){}}
  const st=[],seen=new Set(); for(const [t,i,x] of window.__wl){const k=i+'_'+Math.round(x/40); if(!seen.has(i)){seen.add(i); st.push(t);}}
  st.sort((a,b)=>a-b); const steps=st.filter((t,j)=>j===0||t-st[j-1]>0.12);
  const fo=[],fc=[]; let prev=0; const F=window.__fr.sort((a,b)=>a[0]-b[0]); for(const [t,o] of F){if(prev<=0&&o>0) fo.push(t); if(prev>0&&o<=0) fc.push(t); prev=o;}
  return {steps,fopen:fo,fclose:fc}},data.dur);
 fs.writeFileSync(out,JSON.stringify(R)); console.log(R.steps.length,'steps',R.fopen.length,'fridge'); await b.close()})();
