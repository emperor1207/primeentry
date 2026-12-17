(function(){
  var list=document.getElementById('sample-list');
  if(!list)return;
  var bar=document.getElementById('filters');
  fetch('assets/samples.json').then(function(r){return r.json()}).then(function(items){
    items.sort(function(a,b){return (b.date||'').localeCompare(a.date||'')});
    if(!items.length){
      list.innerHTML='<p class="note">Downloadable document samples are being prepared. In the meantime, see the anonymized case snapshots on the <a href="index.html#work">home page</a>.</p>';
      return;
    }
    var cats=['All'];items.forEach(function(i){if(cats.indexOf(i.category)<0)cats.push(i.category)});
    function draw(cat){
      list.innerHTML='';
      items.filter(function(i){return cat==='All'||i.category===cat}).forEach(function(i){
        var d=document.createElement('article');d.className='card sample';
        var m=document.createElement('div');m.className='meta';m.textContent=i.category+(i.date?' | '+i.date:'');
        var h=document.createElement('h3');h.textContent=i.title;
        var p=document.createElement('p');p.textContent=i.description;
        var a=document.createElement('a');a.className='btn';a.href=i.file;a.target='_blank';a.rel='noopener';a.textContent='Open sample (PDF)';
        d.append(m,h,p,a);list.appendChild(d);
      });
    }
    cats.forEach(function(c,idx){
      var b=document.createElement('button');b.type='button';b.textContent=c;b.setAttribute('aria-pressed',idx===0);
      b.onclick=function(){bar.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');draw(c)};
      bar.appendChild(b);
    });
    draw('All');
  }).catch(function(){list.innerHTML='<p class="note">Samples could not load. Open the site through Live Server or your hosted link, not by double-clicking the file.</p>'});
})();

(function(){
  var S=window.SITE||{};
  var bookingConfigured=!!(S.booking&&S.booking.trim());
  document.querySelectorAll('[data-booking]').forEach(function(a){
    a.href=bookingConfigured?S.booking:'contact.html#appointment-request';
    if(bookingConfigured){a.target='_blank';a.rel='noopener'}
  });
  var f=document.getElementById('contact-form');
  var formConfigured=S.formId&&S.formId.indexOf('YOUR_FORM_ID')===-1;
  if(f&&formConfigured)f.action='https://formspree.io/f/'+S.formId;
  else if(f){
    var submit=f.querySelector('[type="submit"]');
    if(submit){submit.disabled=false;submit.textContent='Open email draft'}
    var notice=document.createElement('p');
    notice.className='note';
    notice.setAttribute('role','status');
    notice.textContent='The direct form service is not connected yet. Submit to open an email draft addressed to sulaimonhamzat16@gmail.com.';
    f.insertBefore(notice,submit);
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var data=new FormData(f);
      var subject='Website inquiry from '+(data.get('name')||'visitor');
      var body='Name: '+(data.get('name')||'')+'\nEmail: '+(data.get('email')||'')+'\nCategory: '+(data.get('category')||'')+'\n\n'+(data.get('message')||'');
      window.location.href='mailto:sulaimonhamzat16@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    });
  }
  var box=document.getElementById('testimonial-list');
  if(box){
    fetch('assets/testimonials.json').then(function(r){return r.json()}).then(function(items){
      if(!items.length)return;
      items.forEach(function(t){
        var q=document.createElement('blockquote');q.className='card quote';
        var p=document.createElement('p');p.textContent='\u201C'+t.quote+'\u201D';
        var c=document.createElement('footer');c.textContent=t.name+(t.role?', '+t.role:'')+(t.category?' ('+t.category+')':'');
        q.append(p,c);box.appendChild(q);
      });
      document.getElementById('testimonials').hidden=false;
    }).catch(function(){});
  }
})();
