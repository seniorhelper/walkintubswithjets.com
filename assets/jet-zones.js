/* Jet zone explorer: explains what each jet zone does. No prices. */
(function(){
  var out=document.getElementById('jz-out'); if(!out) return;
  var Z={
    upper:{t:'Upper back and shoulders',what:'Jets high on the backrest, on models with a tall back.',type:'Water jets if they sit below the waterline. A warm hand shower over the shoulders often reaches this zone better.',check:'Water depth with you seated, and the height of the top back jets above the seat.',doc:'Is warm water on my neck and shoulders fine with my blood pressure?'},
    back:{t:'Lower back (V-back)',what:'Two lines or a V of nozzles beside the spine at about belt height.',type:'Water jets that can be aimed and turned down.',check:'Height of the lowest and highest back jets above the seat, compared with your sore spot.',doc:'Is firm pressure on my lower back okay with my back condition or past surgery?'},
    hips:{t:'Seat and hips',what:'Jets in the seat or the sides of the seat well, pressing up into the thighs and hips.',type:'Air jets for a gentle feel, or low water jets for more pressure.',check:'Seat width and whether seat jets have their own switch.',doc:'Do I bruise easily, and should I avoid strong jets on my thighs?'},
    calves:{t:'Calves',what:'Jets on the front wall of the foot well, behind your lower legs.',type:'Water jets, ideally on their own pump or switch.',check:'Foot-well depth and calf-jet height, compared with your own calf height when seated.',doc:'Is moving water on my legs fine with my circulation or any swelling?'},
    feet:{t:'Feet and soles',what:'Jets in the floor of the foot well, aimed up at the soles.',type:'Water jets on low, or air jets for a soft fizz.',check:'Whether the foot jets can be turned down or off on their own.',doc:'My feet are numb or tingly. Should I use foot jets at all, and what water temperature is right for me?'},
    air:{t:'All over, gentle',what:'Many small air holes in the seat and floor that send bubbles up around you.',type:'Air jets. Some systems warm the air; an inline heater helps hold the water warm.',check:'Whether the air lines purge themselves after use, and if the air is warmed.',doc:'Is a warm bath of about 10 minutes a good starting point for me?'}
  };
  var picks=[];
  var btns=document.querySelectorAll('.jz-b');
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function render(){
    document.querySelectorAll('.jz-dots g').forEach(function(g){g.classList.toggle('on',picks.indexOf(g.getAttribute('data-z'))>-1);});
    if(!picks.length){out.innerHTML='<p class="jz-hint">Pick one or more zones to see your notes.</p>';return;}
    var h='<h3>Your jet zone list ('+picks.length+')</h3>';
    picks.forEach(function(k){var z=Z[k];
      h+='<div class="jz-card"><h3>'+esc(z.t)+'</h3><p><strong>What it is:</strong> '+esc(z.what)+'</p><p><strong>Jet type that suits it:</strong> '+esc(z.type)+'</p><p><strong>Check on the spec sheet:</strong> '+esc(z.check)+'</p><p><strong>Ask your doctor:</strong> '+esc(z.doc)+'</p></div>';});
    h+='<p>Read this list to us at <a href="tel:+18887792284">1-888-779-2284</a> or paste it into the <a href="/free-quote/">quote form</a>, and we will match it to models that fit.</p>';
    out.innerHTML=h;
  }
  btns.forEach(function(b){b.addEventListener('click',function(){
    var k=b.getAttribute('data-z'),i=picks.indexOf(k);
    if(i>-1){picks.splice(i,1);b.setAttribute('aria-pressed','false');}else{picks.push(k);b.setAttribute('aria-pressed','true');}
    render();
  });});
  var c=document.getElementById('jz-clear');
  if(c) c.addEventListener('click',function(){picks=[];btns.forEach(function(b){b.setAttribute('aria-pressed','false');});render();});
  render();
})();
