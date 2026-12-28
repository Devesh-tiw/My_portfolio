const reduceMotion=matchMedia("(prefers-reduced-motion:reduce)"),TAU=Math.PI*2;
// Functional gradient descent demonstration.
const plot=document.getElementById("opt-canvas"),pc=plot.getContext("2d"),rate=document.getElementById("rate"),rateOut=document.getElementById("rate-value"),state=document.getElementById("opt-state");
let pw=0,ph=0,pr=1,trace=[3.5],optTimer=null;
function plotResize(){const r=plot.getBoundingClientRect();pw=r.width;ph=r.height;pr=Math.min(devicePixelRatio||1,2);if(!pw||!ph)return;plot.width=pw*pr;plot.height=ph*pr;pc.setTransform(pr,0,0,pr,0,0);renderPlot();}
function renderPlot(){if(!pw||!ph)return;pc.clearRect(0,0,pw,ph);const m={left:35,right:21,top:20,bottom:28},w=pw-m.left-m.right,h=ph-m.top-m.bottom;const X=x=>m.left+(x+4)/8*w,Y=y=>m.top+h-y/16*h;
 pc.font="10px monospace";pc.textAlign="right";pc.textBaseline="middle";
 for(let y=0;y<=16;y+=4){pc.strokeStyle="#b2eddf1b";pc.beginPath();pc.moveTo(m.left,Y(y));pc.lineTo(pw-m.right,Y(y));pc.stroke();pc.fillStyle="#a2c7bb";pc.fillText(y,m.left-7,Y(y));}
 pc.textAlign="center";for(let x=-4;x<=4;x+=2){pc.strokeStyle="#b2eddf13";pc.beginPath();pc.moveTo(X(x),m.top);pc.lineTo(X(x),m.top+h);pc.stroke();pc.fillStyle="#a2c7bb";pc.fillText(x,X(x),ph-12);}
 pc.strokeStyle="#89edc9";pc.lineWidth=2;pc.beginPath();for(let i=0;i<=160;i++){const x=-4+i/20,y=x*x;i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y));}pc.stroke();
 pc.strokeStyle="#edfff2a8";pc.lineWidth=1;pc.setLineDash([3,4]);pc.beginPath();trace.forEach((x,i)=>i?pc.lineTo(X(x),Y(x*x)):pc.moveTo(X(x),Y(x*x)));pc.stroke();pc.setLineDash([]);
 trace.forEach((x,i)=>{pc.beginPath();pc.arc(X(x),Y(x*x),i===trace.length-1?5:3,0,TAU);pc.fillStyle=i===trace.length-1?"#e8fff0":"#b5ffdc99";pc.fill();});
 const x=trace.at(-1);pc.strokeStyle="#c7ffda80";pc.beginPath();pc.moveTo(X(x),Y(x*x));pc.lineTo(X(x),Y(0));pc.stroke();
}
function resetOpt(){clearInterval(optTimer);optTimer=null;trace=[3.5];state.textContent="Ready · initial x = 3.5";document.getElementById("run-descent").disabled=false;renderPlot();}
rate.addEventListener("input",()=>{rateOut.value=Number(rate.value).toFixed(2);resetOpt();});
document.getElementById("reset-descent").addEventListener("click",resetOpt);
document.getElementById("run-descent").addEventListener("click",()=>{resetOpt();const btn=document.getElementById("run-descent");btn.disabled=true;const eta=Number(rate.value);const step=()=>{const x=trace.at(-1),next=x-2*eta*x;trace.push(next);renderPlot();state.textContent="Iteration "+(trace.length-1)+" · x = "+next.toFixed(3)+" · loss = "+(next*next).toFixed(4);if(Math.abs(next)<.005||trace.length>=100){clearInterval(optTimer);optTimer=null;btn.disabled=false;state.textContent+=(Math.abs(next)<.005?" · converged":" · stopped at limit");}};step();optTimer=setInterval(step,reduceMotion.matches?35:200);});
new ResizeObserver(plotResize).observe(plot);
