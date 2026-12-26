(function(){
  var EN={
    'nav-field':'What you see','nav-control':'Controllers','nav-alerts':'Alerts','login':'Sign in','nav-back':'\u2190 tutaluy','f-priv':'Privacy','f-acc':'Accessibility','nav-ai':'AI agent','nav-how':'Getting started','nav-contact':'Contact',
    'h1':'AI in<br>the field.','sub':'It reads the sensors in your plot and tells you when and how much to irrigate and feed.',
    'cta':'Talk to us','cta2':'See what it shows',
    'why-h':'Irrigate by the plant,<br>not by the clock.',    'pr1':'Save<br><em>water.</em>','pr1p':'Irrigate only when the substrate dries.',
    'pr2':'Save<br><em>fertiliser.</em>','pr2p':'Add only what the plant takes up.',
    'pr3':'More<br><em>yield.</em>','pr3p':'No stress, a steady harvest.',
    'pr4':'Simple<br><em>to use.</em>','pr4p':'One screen on your phone.',
    'ai-h':'An AI agent<br>that knows your plants.','ai-l':'Like an agronomist who has been with you for many seasons.',
    'a1t':'Learns','a1h':'How you grow','a1p':'Varieties, dates and lessons from every season.',
    'a2t':'Listens','a2h':'To the plant’s needs','a2p':'Sensors, weather and growth stage.',
    'a3t':'Integrates','a3h':'Into a single insight','a3p':'A recommendation with a reason. You decide.',
    'ch-top':'Agent · Greenhouse 91',
    'ch-time':'based on a real message',
    'm4':'A short daily review.',
    'm5':'Today went smoothly. One item for your attention:<br><b>Plot 5:</b> only 300 L were delivered in 60 minutes this morning. Check whether the filter or the drippers are blocked.<br><b>All other plots:</b> fine.',
    'ask':'Ask the agent\u2026',
    'field-h':'One look,<br>and you know.','field-l':'One irrigation, from filter to drain. Tap a point.',
    'field-n':'A simulation with sample data.',
    's-filter-t':'Filter','s-filter-q':'Is the filter clean?','s-filter-p':'Flow dropping? You get an alert before the plant feels it.','s-filter-u':'of the normal flow','s-filter-c':'orange line: the alert threshold, 85%',
                        's-water-t':'Water','s-water-q':'How much water really arrived?','s-water-p':'Every litre is counted and compared with the plan.','s-water-u':'m³ today','s-water-c':'of 9.6 m³ planned',
    's-fert-t':'Fertiliser','s-fert-q':'Is the fertiliser going in properly?','s-fert-p':'How much each pump injected, and how much is left in the tank.','s-fert-u':'EC at the dripper','s-fert-c':'pH 6.1 · bars: fertiliser per day, last week',
    's-valve-t':'Valves','s-valve-q':'What is irrigating now?','s-valve-p':'Which valve is open, how long is left and what comes next.','s-valve-u':'min left','s-valve-c':'Greenhouse 1 is open · Greenhouse 2 is next',
    's-sub-t':'Substrate','s-sub-q':'Is the plant thirsty?','s-sub-p':'Moisture through the day, with every irrigation marked.','s-sub-u':'substrate moisture','s-sub-c':'average of 2 sensors',
    's-drain-t':'Drainage','s-drain-q':'How much ran out?','s-drain-p':'Drainage after every irrigation, and whether salts build up.','s-drain-u':'drainage','s-drain-c':'on target, 20% to 30%',
    's-climate-t':'Climate','s-climate-q':'What is happening around the plant?','s-climate-p':'Heat, humidity and radiation drive the fans, screen and curtain.','s-climate-u':'in the greenhouse','s-climate-c':'temperature now',
    'sn-h':'Sensors.<br><em>What we measure.</em>','sn1':'Substrate moisture','sn1s':'when the plant is thirsty','sn2':'Water meter',
    'sn2s':'m³ per hour','sn3':'Drainage','sn3s':'how much ran out','sn4':'EC and pH',
    'sn4s':'at the dripper and the drain','sn5':'Fertiliser tanks','sn5s':'amount and composition','sn6':'Heat and humidity',
    'sn6s':'inside the greenhouse','col-s':'for a small site','col-c':'for controlled fertigation','con-n':'They keep working without internet. The system also supports other irrigation controllers.',
    'cd1':'Irrigation','cd1s':'Greenhouse 1 is open','cd2':'Fertigation','cd2s':'by EC and pH',
    'cd3':'Filters','cd3s':'flow is normal','cd4':'Circulation fans','cd4s':'running',
    'cd5':'Exhaust fans','cd5s':'above 30°','cd6':'Thermal screen','cd6s':'at 17:30',
    'cd7':'Curtain height','cd7s':'at 18:00','nav-sensors':'Sensors',
    'talk-who':'AI agent','c-filter':'Filter','c-filter-v':'OK','c-water':'Flow, m³/h','c-fert':'Fertiliser, L/h','c-valve':'Valve','c-sub':'Moisture','c-drain':'Drainage','c-climate':'Heat',
    'con-h':'Controllers.<br><em>What we run.</em>','con-l':'From your phone, by the clock or by a sensor.',
           'r6b':'EC and pH monitoring','r6c':'EC and pH control','r7b':'Up to 12 valves','r7c':'Expandable',
    'al-h':'Rings only<br>when it matters.','al-l':'A fault that puts the plant at risk reaches you at once. The rest waits for the daily summary.',    'al-now':'At once','al-dig':'In the daily summary',
    'al1h':'No flow during irrigation · Greenhouse 2','al1p':'Check the valve, pump and water meter.',
    'al2h':'Fertiliser missing from pump 2 · Greenhouse 1','al2p':'Check the pump and its tank.',
    'al3h':'Low drain pH · Greenhouse 3','al3p':'Check the acid dosing.',
    'al4':'Low flow on valve 4, 71% of normal.','al5':'Irrigation in the tunnel ran longer than usual.','al6':'Moisture below the threshold in plot 5.',
    'how-h':'Install,<br>connect, see.',
    'st1h':'Choose what to measure','st1p':'By your crop and what you already have.','st2h':'Install and connect','st2p':'Installation is part of the project.','st3h':'Open it on your phone','st3p':'Live data, a summary and alerts.',
    'pt1b':'The data stays yours',    'pt0b':'Suits soil too',    'pt2b':'Grows with your business',    'pt3b':'Built on hands-on experience',    'c-h':'Let’s hear<br>what the plant says.','c-l':'Tell us what you grow, and we’ll come back with a tailored proposal.',
    'f-n':'Name','f-p':'Phone','f-c':'Crop','f-s':'Gutters / dunam','f-btn':'Send on WhatsApp',
    'o1':'Strawberry','o2':'Tomato','o3':'Cucumber','o4':'Pepper','o6':'Orchard','o7':'Field crop','o5':'Other',
    'consent':'This opens a WhatsApp link with the details you entered; we use them only to get in touch with you. <a href="../en/privacy.html">Privacy policy</a>.',
    'foot':'© NITUR · HaRimon 91, Moshav Achituv · by tutaluy'
  };
  var HE={};
  var site=document.getElementById('site');
  document.querySelectorAll('[data-i]').forEach(function(el){var k=el.getAttribute('data-i');if(!(k in HE))HE[k]=el.innerHTML;});
  var lang='he';
  try{lang=localStorage.getItem('nitur-lang')||'he';}catch(e){}
  var btn=document.getElementById('lang');
  function apply(){
    var d=lang==='en'?EN:HE;
    document.querySelectorAll('[data-i]').forEach(function(el){var k=el.getAttribute('data-i');if(d[k]!=null)el.innerHTML=d[k];});
    document.documentElement.dir=lang==='en'?'ltr':'rtl';document.documentElement.lang=lang;
    // The dashboard is another origin and can't read nitur-lang, so the login
    // link carries the choice; the dashboard's login page follows it.
    document.querySelectorAll('a.login').forEach(function(a){a.href='https://dashboard.nitur-ai.com/v2?lang='+lang;});
    document.querySelectorAll('img[data-alt-en]').forEach(function(m){if(!m.dataset.altHe)m.dataset.altHe=m.alt;m.alt=lang==='en'?m.dataset.altEn:m.dataset.altHe;});
    btn.textContent=lang==='en'?'עב':'EN';btn.setAttribute('aria-label',lang==='en'?'עברית':'English');
  }
  btn.addEventListener('click',function(){lang=lang==='en'?'he':'en';try{localStorage.setItem('nitur-lang',lang);}catch(e){}apply();});
  apply();

  document.getElementById('leadForm').addEventListener('submit',function(e){
    e.preventDefault();
    var f=e.target,sent=document.getElementById('sent');
    if(!f.n.value.trim()||!f.p.value.trim()){sent.textContent=lang==='en'?'Name and phone are needed.':'צריך שם וטלפון.';return;}
    var msg=(lang==='en'?'Hi, I’d like to hear about NITUR. ':'שלום, אשמח לשמוע על NITUR. ')+
      f.n.value.trim()+', '+f.p.value.trim()+', '+f.c.value+(f.s.value?', '+f.s.value:'');
    var url='https://wa.me/972546324746?text='+encodeURIComponent(msg);
    sent.innerHTML='';var a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';
    a.textContent=lang==='en'?'Open WhatsApp with your details':'פתיחת וואטסאפ עם הפרטים';sent.appendChild(a);
  });

  var hd=document.querySelector('header');
  function onScroll(){hd.classList.toggle('solid',scrollY>40);}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fit(c){var r=c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
    if(!r.width||!r.height)return null;c.width=r.width*dpr;c.height=r.height*dpr;var x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);return {x:x,w:r.width,h:r.height};}
  /* behind the hero: gentle heartbeat lines, like the one running through the logo */
  var sky=document.getElementById('sky'),skyT=0;
  function beat(x,w,h,y,amp,phase,period,col,lw){
    x.beginPath();x.lineJoin='round';x.lineCap='round';x.strokeStyle=col;x.lineWidth=lw;
    for(var px=-10;px<=w+10;px+=2){
      var u=((px+phase)%period+period)%period/period, dy=0;
      if(u>.30&&u<.34)dy=-amp*.35*Math.sin((u-.30)/.04*Math.PI);
      else if(u>=.34&&u<.40)dy=amp*Math.sin((u-.34)/.06*Math.PI);
      else if(u>=.40&&u<.50)dy=-amp*.55*Math.sin((u-.40)/.10*Math.PI);
      else if(u>=.50&&u<.62)dy=amp*.22*Math.sin((u-.50)/.12*Math.PI);
      px===-10?x.moveTo(px,y+dy):x.lineTo(px,y+dy);
    }
    x.stroke();
  }
  function drawSky(){var g=fit(sky);if(!g)return;var x=g.x,w=g.w,h=g.h;
    var grad=x.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#E8EEE7');grad.addColorStop(1,'#F4F5F1');x.fillStyle=grad;x.fillRect(0,0,w,h);
    var period=Math.max(420,w*.55);
    for(var r=0;r<6;r++){var y=h*(.22+r*.11),amp=h*.05*(1-r*.08),al=.10+r*.035;
      beat(x,w,h,y,amp,skyT*(.4+r*.12)+r*period*.37,period,'rgba(0,192,98,'+al+')',1.5+r*.3);}
  }
  drawSky();
  if(!reduce)(function loop(){skyT+=.6;drawSky();requestAnimationFrame(loop);})();

  /* the water line: a tab per point; on a phone the drawing moves to the point */
  var scene=document.querySelector('.scene'),svg=document.getElementById('scene'),tabs=[].slice.call(document.querySelectorAll('.tabs [role=tab]'));
  var VW=1360,CX={filter:1267,water:1096,fert:920,valve:686,sub:330,drain:270,climate:300},narrow=matchMedia('(max-width: 760px)'),vx=null,raf=0,cur='sub';
  document.documentElement.classList.add('js');scene.classList.add('on');
  function view(jump){
    cancelAnimationFrame(raf);
    if(!narrow.matches){svg.setAttribute('viewBox','0 0 '+VW+' 440');vx=null;return;}
    var w=Math.min(VW,440*svg.clientWidth/(svg.clientHeight||300)),to=Math.max(0,Math.min(VW-w,CX[cur]-w/2));
    function put(){svg.setAttribute('viewBox',vx+' 0 '+w+' 440');}
    if(jump||reduce||vx==null){vx=to;put();return;}
    (function step(){vx+=(to-vx)*.16;if(Math.abs(to-vx)<1)vx=to;else raf=requestAnimationFrame(step);put();})();
  }
  function pick(k,focus){
    cur=k;
    tabs.forEach(function(t){var on=t.id==='t-'+k;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on;
      if(on){if(focus)t.focus({preventScroll:true});var bar=t.parentNode;if(bar.scrollWidth>bar.clientWidth){var a=t.getBoundingClientRect(),b=bar.getBoundingClientRect();bar.scrollBy({left:a.left+a.width/2-b.left-b.width/2,behavior:reduce?'auto':'smooth'});}}});
    svg.querySelectorAll('.st').forEach(function(g){g.classList.toggle('cur',g.getAttribute('data-s')===k);});
    view();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){pick(t.id.slice(2));});
    t.addEventListener('keydown',function(e){
      var fwd=document.documentElement.dir==='rtl'?'ArrowLeft':'ArrowRight',back=fwd==='ArrowLeft'?'ArrowRight':'ArrowLeft';
      var n=e.key===fwd?i+1:e.key===back?i-1:e.key==='Home'?0:e.key==='End'?tabs.length-1:null;
      if(n==null)return;e.preventDefault();pick(tabs[(n+tabs.length)%tabs.length].id.slice(2),true);
    });
  });
  svg.addEventListener('click',function(e){var g=e.target.closest('.st');if(g)pick(g.getAttribute('data-s'));});
  pick('water');

  /* the live drawing: one irrigation, open to drain, in 30 s of sample data */
  var LEN=30,OPEN=4,SHUT=22,MIN=5,sim=reduce?18:3,last=0,seen=false,paused=reduce,stateEl=document.getElementById('state'),pauseBtn=document.getElementById('pause'),talk=document.getElementById('talk');talk.hidden=false;
  function ease(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);}
  function put(k,v){var e=svg.querySelector('[data-c='+k+'] .v');if(e.textContent!==v)e.textContent=v;}
  function big(k,v){var e=document.querySelector('#p-'+k+' .val b');if(e.textContent!==v)e.textContent=v;}
  function cap(k,v){var e=document.querySelector('#p-'+k+' .val small');if(e.textContent!==v)e.textContent=v;}
  function clock(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
  function paint(){
    var t=sim,E=lang==='en',on=t>=OPEN&&t<SHUT,left=(SHUT-t)/(SHUT-OPEN)*MIN*60,w=Math.sin(t*2.1)*.1;
    var flow=on?Math.max(0,11.6*ease(OPEN,OPEN+2,t)+w):0,fert=on?38*ease(OPEN+2,OPEN+4,t)*(1-ease(SHUT-3,SHUT-1,t)):0;
    var wet=t<OPEN?69.6-t*.15:t<SHUT+1?69+7.4*ease(OPEN+1,SHUT+1,t):76.4-6.8*ease(SHUT+1,LEN,t);
    var drain=t<OPEN?24:24*ease(OPEN+9,SHUT+3,t),heat=31+.4*Math.sin(t/LEN*6.283);
    put('water',flow.toFixed(1));put('fert',String(Math.round(fert)));put('valve',on?clock(left):E?'shut':'סגור');
    put('sub',wet.toFixed(1)+'%');put('drain',Math.round(drain)+'%');put('climate',heat.toFixed(1)+'°');
    big('sub',wet.toFixed(1)+'%');big('drain',Math.round(drain)+'%');big('climate',heat.toFixed(1)+'°');big('valve',String(on?Math.ceil(left/60):0));
    cap('valve',on?(E?'Greenhouse 1 is open · Greenhouse 2 is next':'חממה 1 פתוחה · אחריה חממה 2'):(E?'All valves are shut':'כל המגופים סגורים'));
    cap('drain',drain>=20?(E?'on target, 20% to 30%':'בתוך היעד, 20% עד 30%'):(E?'being measured · target 20% to 30%':'נמדד עכשיו · יעד 20% עד 30%'));
    var bar=document.getElementById('drainbar');bar.setAttribute('width',drain*6);bar.setAttribute('x',300-drain*6);
    var open=.45+.4*ease(30.7,31.3,heat);document.getElementById('shade').setAttribute('transform','translate('+(486*(1-open)).toFixed(1)+' 0) scale('+open.toFixed(3)+' 1)');
    var up=150-90*ease(30.7,31.3,heat);document.getElementById('roll').setAttribute('height',up.toFixed(1));document.getElementById('rollbar').setAttribute('y',(196+up).toFixed(1));
    scene.classList.toggle('rest',!on);scene.classList.toggle('dry',!(t>OPEN+9&&t<SHUT+3));scene.classList.toggle('still',paused);
    stateEl.classList.toggle('on',on);
    stateEl.children[1].textContent=on?(E?'Irrigating now':'משקה עכשיו'):(E?'At rest':'במנוחה');
    stateEl.children[2].textContent=on?(E?'Greenhouse 1, '+clock(left)+' min left':'חממה 1, נותרו '+clock(left)+' דק׳'):t>=SHUT?(E?'The irrigation is done, the drain is checked':'ההשקיה הסתיימה, בודקים את הנקז'):(E?'The next irrigation is about to start':'ההשקיה הבאה עומדת להתחיל');
    var q=t<OPEN?0:t<OPEN+4?1:t<SHUT?2:3,Q=(E?[['Is it time to irrigate?','Yes. Moisture is down to 69% and the greenhouse is at 31°.'],['Is everything all right?','Greenhouse 1 has opened. The flow is climbing to 11.6 m³/h, as usual.'],['Is the fertiliser going in?','Yes. The water flow is normal too, and moisture is rising.'],['How did the irrigation go?','Well. Drainage is on target, so nothing needs changing next time.']]
      :[['הגיע הזמן להשקות?','כן. הרטיבות ירדה ל-69% ובחממה 31°.'],['הכול תקין?','חממה 1 נפתחה. הספיקה עולה ל-11.6 מ״ק לשעה, כרגיל.'],['הדשן נכנס?','כן. גם ספיקת המים תקינה, והרטיבות עולה.'],['איך הייתה ההשקיה?','טובה. הנקז בתוך היעד, אז אין מה לשנות בפעם הבאה.']])[q];
    if(talk.children[1].textContent!==Q[0]){talk.children[1].textContent=Q[0];talk.children[2].textContent=Q[1];}
    pauseBtn.textContent=paused?(E?'Play':'הפעלה'):(E?'Pause':'עצירה');
  }
  function tick(now){if(!seen||paused){last=0;return;}if(last)sim=(sim+Math.min(.25,(now-last)/1000))%LEN;last=now;paint();setTimeout(function(){requestAnimationFrame(tick);},90);}
  function go(){if(seen&&!paused&&!last)requestAnimationFrame(tick);}
  pauseBtn.hidden=false;pauseBtn.addEventListener('click',function(){paused=!paused;paint();go();});
  btn.addEventListener('click',paint);
  new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;go();}).observe(document.getElementById('field'));
  paint();
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){drawSky();view(true);},120);});
})();
