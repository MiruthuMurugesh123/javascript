export const TEXT_SETS={
 common:["the","quick","brown","fox","jumps","over","lazy","dog","practice","makes","progress","every","single","day","keep","your","focus","steady","and","let","the","rhythm","guide","your","hands","across","the","keyboard","with","confidence","and","care","small","steps","can","lead","to","great","results","when","you","stay","patient","and","consistent","typing","is","a","skill","that","grows","with","time","effort","and","curiosity","build","speed","without","forgetting","accuracy","take","a","breath","and","begin"],
 punctuation:["Learning","to","type","well","takes","practice:","stay","calm,","keep","your","eyes","ahead,","and","trust","your","fingers.","Accuracy","first;","speed","will","follow!","Every","session","is","a","new","chance","to","improve."],
 numbers:["482","16","907","35","1206","74","999","208","51","640","17","385","2026","68","4","731","902","56","110","43","875","300","28","614"],
 code:["const","function","return","let","array","object","string","number","boolean","document","querySelector","addEventListener","localStorage","classList","createElement","value","innerText","console","debug","import","export","module","const","for","while","if","else","true","false","null","undefined"],
 quotes:["Great things are done by a series of small things brought together.","It always seems impossible until it is done.","The secret of getting ahead is getting started.","Success is the sum of small efforts repeated day in and day out."]
};
export function createTarget(mode, length=90){
 const source=TEXT_SETS[mode]||TEXT_SETS.common;
 if(mode==='quotes')return source[Math.floor(Math.random()*source.length)];
 const shuffled=[...source].sort(()=>Math.random()-.5);let out=[];
 while(out.length<length)out.push(...shuffled);
 return out.slice(0,length).join(' ');
}
