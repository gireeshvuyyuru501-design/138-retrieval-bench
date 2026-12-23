// Retrieval Bench — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  if(!a||c>Math.min(a,b))throw Error('Invalid relevance counts');
  return [100*c/a,b?100*c/b:0,100*(a-c)/a]
}
if(typeof module!=='undefined')module.exports=score
