import {readdirSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const inp='/input',out='/output';
let files=[];try{files=readdirSync(inp).filter(f=>f.endsWith('.in'))}catch{}
mkdirSync(out,{recursive:true});
for(const f of files){
 const text=readFileSync(inp+'/'+f,'utf8');
 const lines=text.length?text.split('\n'):[];
 if(lines.length&&lines[lines.length-1]==='')lines.pop();
 const ans=new Array(lines.length);
 for(let i=0;i<lines.length;i++){
  const s=lines[i].replace(/ /g,'').toUpperCase();
  const a=s.charCodeAt(0),b=s.charCodeAt(1);
  if(!(a>=65&&a<=90&&b>=65&&b<=90)){ans[i]='XX INVALID';continue}
  const cc=s.slice(0,2);let ok=s.length>=15&&s.length<=34;
  if(ok){const c=s.charCodeAt(2),d=s.charCodeAt(3);ok=c>=48&&c<=57&&d>=48&&d<=57}
  if(ok){for(let j=4;j<s.length;j++){const c=s.charCodeAt(j);if(!((c>=48&&c<=57)||(c>=65&&c<=90))){ok=false;break}}}
  if(ok){let rem=0;const t=s.slice(4)+s.slice(0,4);
   for(let j=0;j<t.length;j++){const c=t.charCodeAt(j);
    if(c>=48&&c<=57)rem=(rem*10+c-48)%97;
    else{const v=c-55;rem=(rem*10+((v/10)|0))%97;rem=(rem*10+v%10)%97}}
   ok=rem===1}
  ans[i]=cc+(ok?' VALID':' INVALID');
 }
 // validate: one answer per input line
 if(ans.length!==lines.length)throw new Error('line count mismatch');
 writeFileSync(out+'/'+f.slice(0,-3)+'.out',ans.length?ans.join('\n')+'\n':'');
}
