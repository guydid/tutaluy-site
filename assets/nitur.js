(function(){
  var EN={
    'nav-field':'What you see','nav-control':'Controllers','nav-alerts':'Alerts','login':'Sign in','nav-back':'\u2190 tutaluy','f-priv':'Privacy','f-acc':'Accessibility','nav-ai':'AI agent','nav-how':'Getting started','nav-contact':'Contact',
    'h1':'AI in<br>the field.','sub':'Talk to the plant: NITUR’s AI reads the sensors in your plot, tells you when and how much to irrigate and feed, and explains why.',
    'cta':'Talk to us','cta2':'See what it shows',
    'why-h':'Irrigate by the plant,<br>not by the clock.','why-l':'When you can see what is happening in the substrate, every drop lands exactly where it should.',
    'pr1':'Save<br><em>water.</em>','pr1p':'Irrigate when the substrate dries out; stop when drainage reaches the target.',
    'pr2':'Save<br><em>fertiliser.</em>','pr2p':'Drain EC shows what the plant actually takes up. What is not absorbed is not added.',
    'pr3':'More<br><em>yield.</em>','pr3p':'A plant without stress does not drop fruit. A stable substrate means a stable harvest.',
    'pr4':'Simple<br><em>to use.</em>','pr4p':'One screen on your phone, large numbers and clear colours. Or just ask the agent.',
    'ai-h':'An AI agent<br>that knows your plants.','ai-l':'An agent that knows your plots, varieties, irrigation and fertigation regimes. Consult it just as you would an agronomist who has been with you for many seasons.',
    'a1t':'Learns','a1h':'How you grow','a1p':'Irrigation, fertigation, varieties and planting dates. The lessons you confirm at the end of a season come back when you plant that variety again.',
    'a2t':'Listens','a2h':'To the plant’s needs','a2p':'The sensors report what is happening in the substrate; the agent weighs it against the weather and the growth stage.',
    'a3t':'Integrates','a3h':'Into a single insight','a3p':'A recommendation for water and fertiliser, with the reason. You decide; it remembers.',
    'ch-top':'Agent · Greenhouse 91',
    'ch-time':'real message, shortened',
    'm4':'A short daily review.',
    'm5':'Today went smoothly. Two items for your attention:<br><b>Plot 5:</b> in the morning only 300 L were delivered over 60 minutes (a low flow of 0.3 m³/h), and an error was logged at the end of the irrigation. Check whether the filter or the drippers are blocked.<br><b>Plot 4:</b> moisture is high and steady (85–86%), but the measured bag produced almost no drainage after the morning irrigation (only 0.12 L). The row still seems to be rewetting after the dry spell; I’ll check again tomorrow morning.<br><b>All other plots:</b> fine.',
    'ask':'Ask the agent\u2026',
    'field-h':'One look,<br>and you know.','field-l':'This is one irrigation in a greenhouse, from the valve opening to the drain. Tap a point for details.',
    'field-n':'A simulation with sample data: a whole irrigation in half a minute. We install only the sensors your crop needs.',
    's-filter-t':'Filter','s-filter-q':'Is the filter clean?','s-filter-p':'The flow of every irrigation is compared with the normal flow of that valve. When a filter starts to clog you see the drop and get an alert, before the plant feels it.','s-filter-u':'of the normal flow','s-filter-c':'orange line: the alert threshold, 80%',
    'cv-h':'Water, fertiliser, filters and climate.<br>In one place.','cv-n':'The numbers are an example. Equipment is switched through a NITUR controller.',
    'cv1h':'Water monitoring','cv1p':'Sensors and control work together: the sensor sees when the substrate dries, the controller opens the water, and the water and drain meters check that the right amount arrived.','cv1a':'substrate moisture','cv1b':'Opens','cv1c':'Greenhouse 1 valve','cv1d':'drainage, on target',
    'cv2h':'Fertiliser in the tanks','cv2p':'How much is left in each tank, how many days it will last and what is in it. A tank that is running out is marked in time, before the plant goes without.','cv2a':'Compound <bdi style="white-space:nowrap">17-10-27</bdi>','cv2b':'620 L left, about 9 days','cv2c':'Calcium nitrate','cv2d':'340 L left, about 5 days',
    'cv3h':'Filter control','cv3p':'A clogged filter lowers the flow. The system compares every irrigation with what is normal for that valve and alerts you to a drop. The filter itself can run by the clock or by a sensor.','cv3a':'Valve 1','cv3b':'Valve 2','cv3c':'Valve 4','cv3d':'Flow below normal, worth checking the filter',
    'cv4h':'Around the plant','cv4p':'Circulation fans, exhaust fans, thermal screen and curtain height: all by the clock or by a sensor, and you can start and stop them from your phone.','cv4a':'Circulation fans','cv4b':'Running','cv4c':'Exhaust fans','cv4d':'Running, above 30°','cv4e':'Thermal screen','cv4f':'Closes at 17:30','cv4g':'Curtain','cv4h2':'Raised',
    's-water-t':'Water','s-water-q':'How much water really arrived?','s-water-p':'The water meter counts every litre and compares it with the plan. When the flow is lower than usual you get a warning of a blockage or low pressure, with the name of the valve.','s-water-u':'m³ today','s-water-c':'of 9.6 m³ planned',
    's-fert-t':'Fertiliser','s-fert-q':'Is the fertiliser going in properly?','s-fert-p':'See how much each pump injected, the EC and pH that reached the dripper, and how much is left in each tank and what it holds. A single pump that did not inject gets its own alert.','s-fert-u':'EC at the dripper','s-fert-c':'pH 6.1 · bars: fertiliser per day, last week',
    's-valve-t':'Valves','s-valve-q':'What is irrigating now?','s-valve-p':'Which valve is open, how long it has left and what comes next. With a NITUR controller you can also skip, pause or stop from your phone.','s-valve-u':'min left','s-valve-c':'Greenhouse 1 is open · Greenhouse 2 is next',
    's-sub-t':'Substrate','s-sub-q':'Is the plant thirsty?','s-sub-p':'A sensor in the substrate or soil shows moisture through the day, with every irrigation marked on the graph. You see whether you were early or late, and how fast the substrate dries.','s-sub-u':'substrate moisture','s-sub-c':'average of 2 sensors',
    's-drain-t':'Drainage','s-drain-q':'How much ran out?','s-drain-p':'The drain meter gives a drainage percentage after every irrigation. Drain EC shows whether salts are building up in the substrate or the plant took up the fertiliser.','s-drain-u':'drainage','s-drain-c':'on target, 20% to 30%',
    's-climate-t':'Climate','s-climate-q':'What is happening around the plant?','s-climate-p':'Sensors inside the greenhouse and a nearby weather station measure heat, humidity and radiation. They drive the fans, thermal screen and curtain, and tell you whether to add an irrigation or skip one.','s-climate-u':'in the greenhouse','s-climate-c':'temperature now',
    'talk-who':'AI agent','c-filter':'Filter','c-filter-v':'OK','c-water':'Flow, m³/h','c-fert':'Fertiliser, L/h','c-valve':'Valve','c-sub':'Moisture','c-drain':'Drainage','c-climate':'Heat',
    'con-h':'Run it<br>from your phone.','con-l':'Two NITUR controllers, by the size of the farm. The system also supports other irrigation controllers.',
    'col-b2':'for a small site','col-c2':'for controlled fertigation','yes':'Yes',    'r1':'Water, irrigations and alerts on your phone','r2':'Change programs and start from your phone','r3':'Irrigation that starts by a sensor','r4':'Keeps irrigating without internet','r5':'Fans, thermal screen, curtain and filter',
    'r6':'EC and pH','r6b':'Monitoring and alerts','r6c':'Automatic control, including acid','r7':'Size','r7b':'Up to 12 valves and 2 fertiliser pumps','r7c':'Expandable',
    'al-h':'Rings only<br>when it matters.','al-l':'A fault that puts the plant at risk reaches you at once, day or night. Everything else waits for one summary, at the hour you chose.','al-l2':'Every alert says where, when and what to check first.',
    'al-now':'At once','al-dig':'In the daily summary',
    'al1h':'No flow during irrigation · Greenhouse 2','al1p':'The valve has been open 12 min, since 06:00, with no water. Check the valve, the pump and the water meter.',
    'al2h':'Fertiliser missing from pump 2 · Greenhouse 1','al2p':'The other pumps worked. Check the pump and its tank.',
    'al3h':'Low drain pH · Greenhouse 3','al3p':'A risk to the roots. Check the acid dosing and the irrigation water.',
    'al4':'Low flow on valve 4, 71% of normal. Possible blockage.','al5':'Irrigation in the tunnel ran longer than usual.','al6':'Moisture below the threshold in plot 5.',
    'how-h':'Install,<br>connect, see.',
    'st1h':'Choose what to measure','st1p':'By your crop, your substrate or soil, and what you already have installed.','st2h':'Install and connect','st2p':'Installation is part of the project: sensors, water and drain meters, and the link to the controller.','st3h':'Open it on your phone','st3p':'Real-time view, a daily summary and alerts. Works on a computer too.',
    'pt1b':'The data stays yours.','pt1':'Full access on a private server or in the cloud, with full data export.',
    'pt0b':'Suits soil too.','pt0':'Orchards, field crops and more, with sensors matched to the crop.',
    'pt2b':'Grows with your business.','pt2':'From a single gutter to arrays of tens of thousands of plants.',
    'pt3b':'Built on hands-on experience.','pt3':'Developed in the field and proven under real growing conditions.',
    'c-h':'Let’s hear<br>what the plant says.','c-l':'Tell us what you grow, and we’ll come back with a tailored proposal.',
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
