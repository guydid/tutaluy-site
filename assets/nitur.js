(function(){
  var EN={
    'nav-field':'What you see','nav-control':'Controllers','nav-alerts':'Alerts','login':'Sign in','nav-back':'\u2190 tutaluy','f-priv':'Privacy','f-acc':'Accessibility','nav-ai':'Assistant','nav-how':'Getting started','nav-contact':'Contact',
    'h1':'Talk<br>to the plant.','sub':'NITUR measures water, fertiliser, substrate and drainage, runs the irrigation, and tells you when something is wrong. All from your phone.',
    'cta':'Talk to us','cta2':'See what it shows',
    'why-h':'Irrigate by the plant,<br>not by the clock.','why-l':'When you can see what is happening in the substrate, every drop lands exactly where it should.',
    'pr1':'Save<br><em>water.</em>','pr1p':'Irrigate when the substrate dries out; stop when drainage reaches the target.',
    'pr2':'Save<br><em>fertiliser.</em>','pr2p':'Drain EC shows what the plant actually takes up. What is not absorbed is not added.',
    'pr3':'More<br><em>yield.</em>','pr3p':'A plant without stress does not drop fruit. A stable substrate means a stable harvest.',
    'pr4':'Simple<br><em>to use.</em>','pr4p':'One screen on your phone, and a conversation with NITUR, your digital agent.',
    'ai-h':'A personal assistant<br>that knows your plants.','ai-l':'An assistant that knows your plots, varieties, irrigation and fertigation regimes. Consult it just as you would an agronomist who has been with you for many seasons.',
    'a1t':'Learns','a1h':'How you grow','a1p':'Irrigation, fertigation, varieties and planting dates. The lessons you confirm at the end of a season come back when you plant that variety again.',
    'a2t':'Listens','a2h':'To the plant’s needs','a2p':'The sensors report what is happening in the substrate; the assistant weighs it against the weather and the growth stage.',
    'a3t':'Integrates','a3h':'Into a single insight','a3p':'A recommendation for water and fertiliser, with the reason. You decide; it remembers.',
    'ch-top':'Assistant · Greenhouse 91',
    'ch-time':'real message, shortened',
    'm4':'A short daily review.',
    'm5':'Today went smoothly. Two items for your attention:<br><b>Plot 5:</b> in the morning only 300 L were delivered over 60 minutes (a low flow of 0.3 m³/h), and an error was logged at the end of the irrigation. Check whether the filter or the drippers are blocked.<br><b>Plot 4:</b> moisture is high and steady (85–86%), but the measured bag produced almost no drainage after the morning irrigation (only 0.12 L). The row still seems to be rewetting after the dry spell; I’ll check again tomorrow morning.<br><b>All other plots:</b> fine.',
    'ask':'Ask the assistant\u2026',
    'field-h':'From the tap to the drain,<br>you see it all.','field-l':'Tap a point on the irrigation line to see what the system tells you about it.',
    'field-n':'The numbers are sample data. We install only the sensors your crop needs.',
    's-water-t':'Water','s-water-q':'How much water really arrived?','s-water-p':'The water meter counts every litre and compares it with the plan. When the flow is lower than usual you get a warning of a blockage or low pressure, with the name of the valve.','s-water-u':'m³ today','s-water-c':'of 9.6 m³ planned',
    's-fert-t':'Fertiliser','s-fert-q':'Is the fertiliser going in properly?','s-fert-p':'See how much each pump injected, the EC and pH that reached the dripper, and how much is left in each tank. A single pump that did not inject gets its own alert.','s-fert-u':'EC at the dripper','s-fert-c':'pH 6.1 · bars: fertiliser per day, last week',
    's-valve-t':'Valves','s-valve-q':'What is irrigating now?','s-valve-p':'Which valve is open, how long it has left and what comes next. With a NITUR controller you can also skip, pause or stop from your phone.','s-valve-u':'min left','s-valve-c':'Greenhouse 1 is open · Greenhouse 2 is next',
    's-sub-t':'Substrate','s-sub-q':'Is the plant thirsty?','s-sub-p':'A sensor in the substrate or soil shows moisture through the day, with every irrigation marked on the graph. You see whether you were early or late, and how fast the substrate dries.','s-sub-u':'substrate moisture','s-sub-c':'average of 2 sensors',
    's-drain-t':'Drainage','s-drain-q':'How much ran out?','s-drain-p':'The drain meter gives a drainage percentage after every irrigation. Drain EC shows whether salts are building up in the substrate or the plant took up the fertiliser.','s-drain-u':'drainage','s-drain-c':'on target, 20% to 30%',
    's-climate-t':'Climate','s-climate-q':'How much will the plant drink today?','s-climate-p':'Sensors inside the greenhouse and a nearby weather station measure heat, humidity and radiation. On a hot day you see that another irrigation is needed; on a cloudy one, that you can skip it.','s-climate-u':'in the greenhouse','s-climate-c':'temperature now',
    'con-h':'With your controller,<br>or with one of ours.','con-l':'Have a Galcon GSI controller? NITUR connects to it and reads from it. Want to run irrigation from your phone too? There are two NITUR controllers.',
    'col-a':'Your controller','col-a2':'Galcon GSI','col-b2':'for a small site','col-c2':'for controlled fertigation','yes':'Yes','no':'No',
    'r1':'Water, irrigations and alerts on your phone','r2':'Change programs and start from your phone','r2a':'On the controller itself','r3':'Irrigation that starts by a sensor','r4':'Keeps irrigating without internet','r4a':'Depends on your controller','r5':'Fans, lights and curtains',
    'r6':'EC and pH','r6a':'Monitoring','r6b':'Monitoring and alerts','r6c':'Automatic control, including acid','r7':'Size','r7a':'As it is today','r7b':'Up to 12 valves and 2 fertiliser pumps','r7c':'Expandable',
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
  var CX={water:1096,fert:920,valve:686,sub:330,drain:270,climate:300},narrow=matchMedia('(max-width: 760px)'),vx=null,raf=0,cur='sub';
  document.documentElement.classList.add('js');scene.classList.add('on');
  function view(jump){
    cancelAnimationFrame(raf);
    if(!narrow.matches){svg.setAttribute('viewBox','0 0 1200 440');vx=null;return;}
    var w=Math.min(1200,440*svg.clientWidth/(svg.clientHeight||300)),to=Math.max(0,Math.min(1200-w,CX[cur]-w/2));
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
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){drawSky();view(true);},120);});
})();
