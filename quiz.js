/* Prüfstand – Prüfungs-Engine
 * Liest window.PRUEFUNG (aus fragen/*.js) und window.PRUEFSTAND_CONFIG (config.js).
 * Ablauf: Einführung -> Fragen -> Überprüfung -> Bestätigung -> Auswertung.
 * Während der Prüfung gibt es KEINE Richtig/Falsch-Rückmeldung und keine Lösungshinweise.
 * Hinweis: Alle Daten (inkl. richtiger Antworten) liegen im Browser und sind dort einsehbar.
 */
(function () {
  'use strict';
  var D = window.PRUEFUNG;
  var C = window.PRUEFSTAND_CONFIG || {};
  var root = document.getElementById('quiz');
  if (!D || !root) { return; }

  if(window.PS_EXTRAS && window.PS_EXTRAS[D.id]) D.fragen = D.fragen.concat(window.PS_EXTRAS[D.id]);
  var pool = D.fragen.slice(), N = pool.length, mode = 'pruefung', timer = null, deadline = 0, session=D.session||{}, started=0, elapsed=0, draftKey=location.pathname+location.search, H=window.PS_HISTORY;
  function timed(){return mode==='zeit'||!!session.minutes;}
  function learning(){return mode==='lernen'||mode==='fehler'||session.learning||session.survival||session.duel;}
  function saveDraft(){if(!H||!H.enabled()||!st||st.phase==='ergebnis'||session.survival||session.duel||session.endless)return false;return H.put('draft',{key:draftKey,href:location.pathname.split('/').pop()+location.search,revision:2,ids:D.fragen.map(function(q){return q.id;}),mode:mode,cur:st.cur,answers:st.answers,order:st.order,remaining:timed()?Math.max(0,deadline-Date.now()):0,elapsed:elapsed+Math.max(0,Date.now()-started)});}
  function resumeDraft(){var d=H&&H.get('draft',null);if(!d||d.key!==draftKey)return;if(d.revision!==2||!Array.isArray(d.ids)||!Array.isArray(d.answers)||!Array.isArray(d.order)||!Object.prototype.hasOwnProperty.call(modes,d.mode)){H.remove('draft');window.alert('Dieser gespeicherte Versuch stammt aus einem älteren Fragenstand. Bitte neu starten.');viewIntro();return;}var map=new Map(pool.map(function(q){return [q.id,q];}));var selected=d.ids.map(function(id){return map.get(id);});if(!selected.length||selected.some(function(q){return !q;})||d.answers.length!==selected.length||d.order.length!==selected.length||selected.some(function(q,i){var a=d.answers[i],o=d.order[i];return !Array.isArray(a)||!Array.isArray(o)||o.length!==q.optionen.length||new Set(o).size!==o.length||o.some(function(k){return !Number.isInteger(k)||k<0||k>=q.optionen.length;})||(q.typ==='gap'?a.some(function(x){return typeof x!=='string';}):a.some(function(x){return x!==null&&(!Number.isInteger(x)||x<0||x>=q.optionen.length);}));})){H.remove('draft');window.alert('Gespeicherter Versuch ist nicht mehr mit den Fragen kompatibel.');viewIntro();return;}D.fragen=selected;N=selected.length;mode=d.mode;elapsed=Math.max(0,Number(d.elapsed)||0);started=Date.now();st={phase:'frage',cur:Math.min(N-1,Math.max(0,d.cur)),answers:d.answers,order:d.order};if(timed()){deadline=Date.now()+Math.max(0,Number(d.remaining)||0);timer=setInterval(tick,250);}viewFrage();}
  function pauseExam(){var prior=H&&H.get('draft',null);if(prior&&prior.key!==draftKey&&!window.confirm('Andere gespeicherte Prüfung ersetzen?'))return;if(saveDraft()){stopTimer();st=null;location.href='dashboard.html';}else{window.alert('Aktiviere zuerst den lokalen Lernverlauf unter Mein Lernen.');}}
  function markButton(q){return h('button',{type:'button',class:'btn-text','aria-pressed':H&&H.marks().includes(q.id)?'true':'false',onclick:function(e){if(!H||!H.enabled()){window.alert('Aktiviere zuerst den lokalen Lernverlauf.');return;}if(H.toggle(q.id)){var on=H.marks().includes(q.id);e.currentTarget.textContent=on?'★ Gemerkt':'☆ Merken';e.currentTarget.setAttribute('aria-pressed',String(on));}}},H&&H.marks().includes(q.id)?'★ Gemerkt':'☆ Merken');}
  var modes = {pruefung:'Prüfungsmodus',lernen:'Lernmodus',zeit:'Zeitprüfung',zufall:'Zufallsprüfung',fehler:'Fehlertraining'};
  var requested = new URLSearchParams(location.search).get('modus'); if(Object.prototype.hasOwnProperty.call(modes,requested)) mode=requested; if(D.id==='meister'&&mode!=='zeit')mode='pruefung'; if(session.locked)mode=session.learning?'lernen':session.minutes?'zeit':'pruefung';
  function stopTimer(){if(timer!==null){clearInterval(timer);timer=null;}}
  function tick(){var seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));var n=document.getElementById('quiz-clock');if(n)n.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');if(seconds===0&&st&&st.phase!=='ergebnis'){stopTimer();submitExam();}}
  function wrongPool(){var hist=window.PS_HISTORY?window.PS_HISTORY.read():[];var latest=hist.find(function(x){return x.id===D.id;});return latest?pool.filter(function(q){return (latest.wrong||[]).includes(q.id);}):[];}
  function feedback(i){var q=D.fragen[i];var node=document.getElementById('lern-feedback');if(!node)return;node.replaceChildren();if(!complete(i)){node.textContent='Bitte zuerst die Antwort vollständig eingeben.';return;}var ok=correct(q,st.answers[i]);node.appendChild(h('p',null,h('strong',null,ok?'Richtig! ':'Noch nicht richtig. '),q.erklaerung));if(session.survival||session.duel){if(!st.locked[i]){st.locked[i]=true;if(!ok)st.faults++;if(ok&&session.duel)st.duel[i%2]++;root.querySelectorAll('fieldset input,fieldset select').forEach(function(n){n.disabled=true;});var reset=root.querySelector('#resetAnswer');if(reset)reset.disabled=true;}if(session.survival&&st.faults>=3){submitExam();return;}var g=document.getElementById('game-status');if(g)g.textContent=session.duel?'Person 1: '+st.duel[0]+' · Person 2: '+st.duel[1]:'Verbleibende Fehler: '+(3-st.faults);}node.appendChild(h('p',null,'Lösung: '+q.richtig.map(function(k){return q.optionen[k];}).join(q.typ==='order'?' → ':' / ')));if(q.quelle)node.appendChild(h('a',{href:q.quelle.url,target:'_blank',rel:'noopener noreferrer'},q.quelle.name));}
  var passPercent = (typeof D.passPercent === 'number') ? D.passPercent :
    (typeof C.passPercent === 'number' ? C.passPercent : null);
  var shuffleOptions = C.shuffleOptions !== false;

  var st = null; // Zustand der laufenden Prüfung
  var firstRender = true;

  /* ---------- Hilfsfunktionen ---------- */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    var i, k;
    if (attrs) {
      for (k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) { continue; }
        if (k === 'class') { el.className = attrs[k]; }
        else if (k.indexOf('on') === 0) { el.addEventListener(k.slice(2), attrs[k]); }
        else if (attrs[k] !== false && attrs[k] !== null && attrs[k] !== undefined) { el.setAttribute(k, attrs[k]); }
      }
    }
    for (i = 2; i < arguments.length; i++) { append(el, arguments[i]); }
    return el;
  }
  function append(el, c) {
    if (c === null || c === undefined || c === false) { return; }
    if (Array.isArray(c)) { c.forEach(function (x) { append(el, x); }); return; }
    if (typeof c === 'string' || typeof c === 'number') { el.appendChild(document.createTextNode(String(c))); return; }
    el.appendChild(c);
  }
  function shuffle(a) {
    var i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pct(x) { return (Math.round(x * 10) / 10).toString().replace('.', ','); }
  function isMulti(q) { return q.typ!=='order'&&q.typ!=='gap'&&q.richtig.length > 1; }
  function norm(s){return String(s).trim().toLocaleLowerCase('de-DE').replace(/\s+/g,' ');}
  function complete(i){var q=D.fragen[i],a=st.answers[i];return q.typ==='order'?a.length===q.richtig.length&&Array.from(a).every(Number.isInteger)&&new Set(a).size===a.length:q.typ==='gap'?!!(a[0]&&String(a[0]).trim()):a.length>0;}
  function correct(q,a){if(q.typ==='gap')return (q.akzeptiert||[q.optionen[q.richtig[0]]]).some(function(x){return norm(x)===norm(a[0]);});if(q.typ==='order')return a.length===q.richtig.length&&Array.from(a).every(function(x,i){return x===q.richtig[i];});return sameSet(a,q.richtig);}
  function updateAnswerStatus(i){var bar=root.querySelector('.balken');if(bar){var done=answeredCount();bar.setAttribute('aria-valuenow',String(done));var fill=bar.querySelector('i');if(fill)fill.style.width=Math.round(done/N*100)+'%';}var sz=document.getElementById('statusZeile');if(sz)sz.replaceWith(statusLine());var chip=root.querySelector('[data-chip="'+(i+1)+'"]');if(chip){chip.className='chip '+(complete(i)?'beantwortet':'offen')+' aktuell';chip.setAttribute('aria-label','Frage '+(i+1)+', '+(complete(i)?'beantwortet':'offen')+', aktuelle Frage');}}
  function clearFeedback(){var f=document.getElementById('lern-feedback');if(f)f.replaceChildren();}
  function timerNode(){return timed()?h('p',{class:'clock'},'Restzeit: ',h('strong',{id:'quiz-clock'},'–')):null;}
  function sameSet(a, b) {
    if (a.length !== b.length) { return false; }
    var s = a.slice().sort(), t = b.slice().sort(), i;
    for (i = 0; i < s.length; i++) { if (s[i] !== t[i]) { return false; } }
    return true;
  }
  function answeredCount() {
    return st.answers.filter(function(a,i){return complete(i);}).length;
  }
  function setView(nodes, focusSel) {
    var initial=firstRender, before=st&&st.phase;
    root.innerHTML = '';
    append(root, nodes);
    firstRender=false;
    if(!initial&&root.animate&&!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){
      root.getAnimations&&root.getAnimations().forEach(function(a){a.cancel();});
      root.animate([{opacity:.5,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'});
    }
    if(initial)return;
    var f=root.querySelector(focusSel||'[data-focus]');
    if(f){f.setAttribute('tabindex','-1');f.focus({preventScroll:true});}
    var target=f||root;
    if(target.getBoundingClientRect){var r=target.getBoundingClientRect();if(r.top<12||r.top>window.innerHeight-64)target.scrollIntoView({block:'start',behavior:'instant'});}
  }
  function onBeforeUnload(e) {
    if (st && (st.phase === 'frage' || st.phase === 'review')) {
      e.preventDefault();
      e.returnValue = '';
      return '';
    }
  }
  window.addEventListener('beforeunload', onBeforeUnload);

  /* ---------- Ansichten ---------- */
  function viewIntro() {
    stopTimer(); st = null; D.fragen=pool.slice(); N=pool.length;
    setView([
      h('div', { class: 'karte' },
        h('h2', { 'data-focus': '1' }, 'Bevor es losgeht'),
        D.beschreibung ? h('p', null, D.beschreibung) : null,
        h('p',{class:'quiz-meta'},h('strong',null,(session.count?Math.min(N,session.count):D.id==='meister'?Math.min(N,100):N)+' Fragen'), ' · Wähle deinen Modus und starte.'),
        h('a',{class:'klein',href:'index.html#ueber-pruefstand'},'So funktioniert Prüfstand'),
        session.locked?h('p',{class:'quiz-meta'},session.minutes?session.minutes+' Minuten':session.survival?'3 Fehler erlaubt':session.duel?'Abwechselnd antworten':'Bereit zum Lernen'):h('div',{class:'mode-select'},h('label',{for:'quiz-mode'},'Modus auswählen'),h('select',{id:'quiz-mode',onchange:function(e){mode=e.target.value;}},Object.keys(modes).filter(function(k){return D.id!=='meister'||k==='pruefung'||k==='zeit';}).map(function(k){return h('option',{value:k,selected:k===mode?'selected':false},modes[k]);})),h('label',{for:'quiz-level'},'Schwierigkeitsstufe'),h('select',{id:'quiz-level'},h('option',{value:'alle'},'Alle Fragen'),h('option',{value:'grundlagen'},'Grundlagen'),h('option',{value:'anwendung'},'Anwendung'),h('option',{value:'vertiefung'},'Vertiefung'))),h('p',{class:'klein',id:'mode-error',role:'status'}),H&&H.get('draft',null)&&H.get('draft',null).key===draftKey?h('button',{class:'btn zweit',type:'button',onclick:resumeDraft},'Gespeicherte Prüfung fortsetzen'):null,h('button', { type: 'button', class: 'btn', id: 'startBtn', onclick: startExam }, 'Prüfung starten')
      )
    ]);
  }

  function startExam() {
    var prior=H&&H.get('draft',null);if(prior&&prior.key===draftKey){if(!window.confirm('Gespeicherten Versuch verwerfen und neu starten?'))return;H.remove('draft');}
    var levelEl=document.getElementById('quiz-level'),level=levelEl?levelEl.value:'alle'; var selected=mode==='fehler'?wrongPool():pool.slice(); if(level!=='alle'&&D.id!=='meister')selected=selected.filter(function(q){return (q.schwierigkeit||(q.richtig.length>1?'vertiefung':q.visual?'anwendung':'grundlagen'))===level;});
    if(!selected.length){document.getElementById('mode-error').textContent='Keine Fragen für diese Auswahl. Fehlertraining benötigt einen gespeicherten Versuch mit offenen oder falschen Fragen.';return;}
    if(session.count)selected=(session.ordered?selected:shuffle(selected)).slice(0,session.count);else if(session.endless)selected=shuffle(selected);else if(D.id==='meister')selected=shuffle(selected).slice(0,100); else if(mode==='zufall'||mode==='zeit')selected=shuffle(selected).slice(0,Math.min(20,selected.length));
    D.fragen=selected;N=selected.length; stopTimer(); if(timed()){deadline=Date.now()+(session.minutes||N)*60000;timer=setInterval(tick,250);} started=Date.now();elapsed=0;
    st = {
      phase: 'frage', cur: 0, answers: [], order: [], pending: false, locked:{}, faults:0, duel:[0,0]
    };
    D.fragen.forEach(function (q) {
      var idx = q.optionen.map(function (_, i) { return i; });
      st.order.push(shuffleOptions ? shuffle(idx) : idx);
      st.answers.push([]);
    });
    viewFrage();
  }

  function chips() {
    return h('ol', { class: 'chips', 'aria-label': 'Übersicht der Fragen' },
      D.fragen.map(function (q, i) {
        var done = complete(i);
        var cls = 'chip' + (done ? ' beantwortet' : ' offen') + (st.phase === 'frage' && i === st.cur ? ' aktuell' : '');
        return h('li', null,
          h('button', {
            type: 'button', class: cls,
            'data-chip': i + 1,
            'aria-label': 'Frage ' + (i + 1) + ', ' + (done ? 'beantwortet' : 'offen') + (st.phase === 'frage' && i === st.cur ? ', aktuelle Frage' : ''),
            'aria-current': (st.phase === 'frage' && i === st.cur) ? 'true' : false,
            onclick: function () { st.cur = i; st.phase = 'frage'; viewFrage(); }
          }, String(i + 1)));
      }));
  }

  function statusLine() {
    var a = answeredCount();
    return h('p', { class: 'status-zeile', id: 'statusZeile' },
      'Beantwortet: ', h('strong', null, a + ' von ' + N), ' · Offen: ', h('strong', null, String(N - a)));
  }

  function viewFrage() {
    st.phase = 'frage';
    var i = st.cur, q = D.fragen[i], multi = isMulti(q);
    var type = multi ? 'checkbox' : 'radio';
    var name = 'antwort';
    var opts = st.order[i].map(function (oi, pos) {
      var id = 'opt-' + i + '-' + pos;
      var checked = st.answers[i].indexOf(oi) !== -1;
      return h('li', null,
        h('label', { class: 'opt', for: id },
          h('input', {
            type: type, name: name, id: id, value: String(oi), checked: checked ? 'checked' : false,
            onchange: function (ev) { onPick(i, oi, ev.target.checked, multi); }
          }),
          h('span', { class: 'opt-text' }, q.optionen[oi])
        ));
    });
    var custom=null;
    if(q.typ==='gap'){custom=h('div',{class:'feld'},h('label',{for:'gap-answer'},'Deine Antwort'),h('input',{id:'gap-answer',type:'text',value:st.answers[i][0]||'',autocomplete:'off',oninput:function(e){st.answers[i]=e.target.value.trim()?[e.target.value]:[];clearFeedback();updateAnswerStatus(i);}}));}
    if(q.typ==='order'){custom=h('div',{class:'mode-select'},q.richtig.map(function(_,pos){return h('div',{class:'feld'},h('label',{for:'order-'+pos},'Position '+(pos+1)),h('select',{id:'order-'+pos,onchange:function(e){var a=st.answers[i].slice();a[pos]=e.target.value===''?null:Number(e.target.value);st.answers[i]=a;clearFeedback();updateAnswerStatus(i);}},h('option',{value:'',selected:!Number.isInteger(st.answers[i][pos])?'selected':false},'Bitte auswählen'),st.order[i].map(function(oi){return h('option',{value:String(oi),selected:st.answers[i][pos]===oi?'selected':false},q.optionen[oi]);})));}));}
    var pctDone = Math.round(answeredCount() / N * 100);
    setView([
      h('div', { class: 'quiz-kopf' },
        h('span', { class: 'frage-nr', 'data-focus': '1', id: 'frageNr' }, session.endless?'Frage '+(i+1):'Frage ' + (i + 1) + ' von ' + N),session.duel?h('p',null,'Person '+(i%2+1)+' ist dran'):null,(session.duel||session.survival)?h('p',{id:'game-status',role:'status'},session.duel?'Person 1: '+st.duel[0]+' · Person 2: '+st.duel[1]:'Verbleibende Fehler: '+(3-st.faults)):null,
        statusLine(),timed()?h('p',{class:'clock'},'Restzeit: ',h('strong',{id:'quiz-clock'},'–')):null),
      h('div', { class: 'balken', role: 'progressbar','aria-label':'Beantwortete Fragen','aria-valuemin':'0','aria-valuemax':N,'aria-valuenow':answeredCount() }, h('i', { style: 'width:' + pctDone + '%' })),
      (session.duel||session.survival||session.endless)?null:chips(),
      h('form', { class: 'frage', onsubmit: function (e) { e.preventDefault(); } },
        h('fieldset', null,
          h('legend', { class: 'frage-text' }, q.frage), q.lernvariante?h('span',{class:'quiz-variant'},'Wiederholung'):null,
          q.visual ? h('div', { class: 'visual', role: 'img', 'aria-label': q.visualAlt || 'Abbildung zur Frage', html: null }) : null,
          q.typ==='gap'?h('p',{class:'multi-hinweis'},'Lückentext – gib deine Antwort ein.'):q.typ==='order'?h('p',{class:'multi-hinweis'},'Reihenfolge – verwende jede Antwort genau einmal.'):multi ? h('p', { class: 'multi-hinweis' }, 'Mehrere Antworten sind richtig: Wähle genau ' + q.richtig.length + ' Antworten aus.') : h('p', { class: 'multi-hinweis' }, q.typ==='tf'?'Richtig oder falsch?':'Wähle eine Antwort aus.'),
          custom||h('ul', { class: 'optionen' }, opts), learning()?[h('button',{type:'button',class:'btn zweit',onclick:function(){feedback(i);}},'Antwort prüfen'),h('div',{id:'lern-feedback',class:'lern-feedback','aria-live':'polite'})]:null
        ),
        h('button', { type: 'button', id:'resetAnswer',class: 'btn-text', onclick: function () { st.answers[i] = []; viewFrage(); } }, 'Antwort zurücksetzen'),markButton(q)
      ),
      h('div', { class: 'nav-reihe' },
        h('button', { type: 'button', class: 'btn zweit', id: 'zurueckBtn', disabled: i === 0||session.duel||session.survival ? 'disabled' : false, onclick: function () { st.cur = i - 1; viewFrage(); } }, 'Zurück'),
        i < N - 1
          ? h('button', { type: 'button', class: 'btn', id: 'weiterBtn', onclick: function () { if((session.duel||session.survival)&&!st.locked[i]){feedback(i);return;}st.cur = i + 1; viewFrage(); } }, 'Weiter')
          : h('button', { type: 'button', class: 'btn', id: 'zurPruefungBtn', onclick: function(){if((session.duel||session.survival)&&!st.locked[i]){feedback(i);return;}if(session.endless){D.fragen=D.fragen.concat(shuffle(pool));N=D.fragen.length;pool.forEach(function(q){st.answers.push([]);st.order.push([]);});for(var j=i+1;j<N;j++)st.order[j]=shuffle(D.fragen[j].optionen.map(function(_,k){return k;}));st.cur=i+1;viewFrage();}else viewReview();} }, session.endless?'Weiterlernen':'Zur Überprüfung')
      ),
      h('div',{class:'nav-reihe'},h('button', { type: 'button', class: 'btn-text', id: 'reviewLink', onclick: viewReview }, 'Runde beenden / Abgabe'),!session.duel&&!session.survival&&!session.endless?h('button',{type:'button',class:'btn-text',onclick:pauseExam},'Speichern & pausieren'):null)
    ]);
    if(timed())tick(); if(st.phase==='ergebnis')return;
    if (q.visual) {
      var v = root.querySelector('.visual');
      v.innerHTML = q.visual; // eigener, fest eingebundener SVG-Code aus fragen/*.js
      var svg = v.querySelector('svg');
      if (svg) { svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false'); }
    }
  }

  function onPick(i, oi, checked, multi) {
    var a = st.answers[i];
    if (multi) {
      if (checked && a.indexOf(oi) === -1) { a.push(oi); }
      if (!checked && a.indexOf(oi)!==-1) { a.splice(a.indexOf(oi), 1); }
    } else {
      st.answers[i] = [oi];
    }
    clearFeedback();
    updateAnswerStatus(i);
  }

  function viewReview() {
    if(session.endless){D.fragen=D.fragen.slice(0,st.cur+1);N=D.fragen.length;st.answers=st.answers.slice(0,N);st.order=st.order.slice(0,N);submitExam();return;}if(session.duel||session.survival){st.answers.forEach(function(a,i){if(!st.locked[i])st.answers[i]=[];});submitExam();return;}
    st.phase = 'review';
    var open = N - answeredCount();
    setView([
      h('h2', { 'data-focus': '1' }, 'Überprüfung vor der Abgabe'),timerNode(),
      h('p', null, 'Prüfe, ob alles beantwortet ist. Du kannst jede Frage noch ändern. ',
        'Beantwortet: ', h('strong', null, (N - open) + ' von ' + N), '. Offen: ', h('strong', { id: 'offenAnzahl' }, String(open)), '.'),
      open > 0 ? h('div', { class: 'hinweis warn' }, 'Achtung: ' + open + (open === 1 ? ' Frage ist' : ' Fragen sind') + ' noch unbeantwortet. Unbeantwortete Fragen zählen 0 Punkte.') : null,
      h('ul', { class: 'review-liste' }, D.fragen.map(function (q, i) {
        var done = complete(i);
        return h('li', { class: done ? 'beantwortet' : 'offen' },
          h('button', { type: 'button', class: 'review-eintrag', 'data-review': i + 1, onclick: function () { st.cur = i; viewFrage(); } },
            h('span', { class: 'rnr' }, 'Frage ' + (i + 1)),
            h('span', { class: 'rtext' }, q.frage),
            h('span', { class: 'rstatus' }, done ? 'Beantwortet' : 'Offen')));
      })),
      h('div', { class: 'nav-reihe' },
        h('button', { type: 'button', class: 'btn zweit', id: 'backToExam', onclick: function () { st.cur = Math.min(st.cur, N - 1); viewFrage(); } }, 'Zurück zur Prüfung'),
        h('button', { type: 'button', class: 'btn', id: 'abgebenBtn', onclick: viewConfirm }, 'Prüfung abgeben')
      )
    ]);
  }

  function viewConfirm() {
    var open = N - answeredCount();
    var box = h('div', { class: 'bestaetigung', role: 'alertdialog', 'aria-labelledby': 'cfTitel', 'aria-describedby': 'cfText', id: 'bestaetigung' },
      h('h3', { id: 'cfTitel', 'data-focus': '1' }, 'Prüfung wirklich abgeben?'),timerNode(),
      h('p', { id: 'cfText' },
        open > 0 ? ('Du hast noch ' + open + (open === 1 ? ' unbeantwortete Frage' : ' unbeantwortete Fragen') + '. Sie zählen 0 Punkte. ') : 'Du hast alle Fragen beantwortet. ',
        'Nach der Abgabe kannst du deine Antworten nicht mehr ändern.'),
      h('div', { class: 'nav-reihe' },
        h('button', { type: 'button', class: 'btn zweit', id: 'cfAbbruch', onclick: viewReview }, 'Abbrechen'),
        h('button', { type: 'button', class: 'btn', id: 'cfJa', onclick: submitExam }, 'Ja, jetzt abgeben')));
    setView([box]);
  }

  function evaluate() {
    var res = { richtig: 0, falsch: 0, offen: 0, items: [] };
    D.fragen.forEach(function (q, i) {
      var a = st.answers[i], status;
      if (!complete(i)) { status = 'offen'; res.offen++; }
      else if (correct(q,a)) { status = 'richtig'; res.richtig++; }
      else { status = 'falsch'; res.falsch++; }
      res.items.push({ i: i, status: status });
    });
    res.punkte = res.richtig; res.max = N;
    res.prozent = N ? (res.punkte / N * 100) : 0;
    return res;
  }

  function submitExam() {
    if(st.phase==='ergebnis')return; stopTimer(); st.phase = 'ergebnis';
    st.result = evaluate(); if(H&&H.get('draft',null)&&H.get('draft',null).key===draftKey)H.remove('draft');
    if(window.PS_HISTORY)window.PS_HISTORY.record({id:D.id,title:D.titel,date:new Date().toISOString(),mode:session.locked?D.titel:modes[mode],percent:st.result.prozent,points:st.result.richtig,max:st.result.max,seconds:Math.round((elapsed+Date.now()-started)/1000),wrong:st.result.items.filter(function(it){return it.status!=='richtig';}).map(function(it){return D.fragen[it.i].id;})});
    viewResult('alle'); if(st.result.prozent===100&&window.PS_CELEBRATE)window.PS_CELEBRATE();
  }

  var LABEL = { richtig: 'Richtig', falsch: 'Falsch', offen: 'Nicht beantwortet' };

  function certificate(){var name=window.prompt('Name auf der Teilnahmebescheinigung (freiwillig):','');if(name===null)return;var r=st.result;setView([h('article',{class:'certificate'},h('p',{class:'eyebrow'},'PRÜFSTAND / WISSEN FÜRS LEBEN'),h('h2',{'data-focus':'1'},'Teilnahmebescheinigung'),h('p',null,'Nichtamtlicher Lern- und Übungstest'),h('h3',null,name.trim().slice(0,100)||'Teilnehmende Person'),h('p',null,D.titel),h('div',{class:'punkte'},r.punkte+' / '+r.max+' Punkte'),h('p',null,pct(r.prozent)+' % · '+new Date().toLocaleDateString('de-DE')),h('p',{class:'klein'},'Selbst erstellte Bescheinigung. Kein amtlicher, verifizierter oder beruflicher Qualifikationsnachweis.'),h('div',{class:'nav-reihe'},h('button',{class:'btn',type:'button',onclick:function(){window.print();}},'Drucken / PDF'),h('button',{class:'btn zweit',type:'button',onclick:function(){viewResult('alle');}},'Zur Auswertung')))]);}
  function viewResult(filter) {
    var r = st.result;
    var bestanden = (passPercent !== null) ? (r.prozent >= passPercent) : null;
    var items = r.items.filter(function (it) { return filter === 'alle' || it.status === filter; });
    function fbtn(key, text) {
      return h('button', { type: 'button', class: 'filter' + (filter === key ? ' aktiv' : ''), 'aria-pressed': filter === key ? 'true' : 'false', 'data-filter': key, onclick: function () { viewResult(key); } }, text);
    }
    setView([
      h('div', { class: 'ergebnis' },
        h('h2', { 'data-focus': '1', id: 'ergTitel' }, 'Auswertung: ' + D.titel),
        h('div', { class: 'punkte', id: 'ergPunkte' }, r.punkte + ' von ' + r.max + ' Punkten'),
        h('div', { class: 'prozent', id: 'ergProzent' }, pct(r.prozent) + ' %'),session.duel?h('p',null,'Person 1: '+st.duel[0]+' Punkte · Person 2: '+st.duel[1]+' Punkte'):null,
        bestanden === null ? null :
          h('div', { class: 'status ' + (bestanden ? 'bestanden' : 'nicht'), id: 'ergStatus' },
            bestanden ? 'Lernziel erreicht (Grenze: ' + pct(passPercent) + ' %)' : 'Lernziel noch nicht erreicht (Grenze: ' + pct(passPercent) + ' %)'),
        h('div', { class: 'zaehler' },
          h('div', { class: 'z-gesamt' }, h('b', { id: 'ergGesamt' }, String(r.max)), 'Fragen gesamt'),
          h('div', { class: 'r' }, h('b', { id: 'ergRichtig' }, String(r.richtig)), 'richtig'),
          h('div', { class: 'f' }, h('b', { id: 'ergFalsch' }, String(r.falsch)), 'falsch'),
          h('div', { class: 'o' }, h('b', { id: 'ergOffen' }, String(r.offen)), 'nicht beantwortet')),
        h('div',{class:'result-meter',role:'progressbar','aria-label':'Erreichte Punktzahl','aria-valuemin':'0','aria-valuemax':r.max,'aria-valuenow':r.punkte},h('i',{style:'--result-width:'+r.prozent+'%'})),
        h('div', { class: 'nav-reihe' },
          h('button', { type: 'button', class: 'btn', id: 'neustartBtn', onclick: viewIntro }, 'Prüfung neu starten'),
          h('a', { class: 'btn zweit', href: 'pruefungen.html' }, 'Alle Prüfungen'),h('a',{class:'btn zweit',href:'dashboard.html'},'Mein Lernen'),h('button',{class:'btn zweit',type:'button',onclick:function(){window.print();}},'Ergebnis drucken / PDF'),h('button',{class:'btn zweit',type:'button',onclick:certificate},'Teilnahmebescheinigung'))
      ),
      h('section', { class: 'rueckblick', 'aria-labelledby': 'rbTitel' },
        h('h2', { id: 'rbTitel' }, 'Auswertung der einzelnen Fragen'),
        h('div', { class: 'filter-reihe' }, fbtn('alle', 'Alle (' + N + ')'), fbtn('richtig', 'Richtig (' + r.richtig + ')'), fbtn('falsch', 'Falsch (' + r.falsch + ')'), fbtn('offen', 'Nicht beantwortet (' + r.offen + ')')),
        items.length === 0 ? h('p', null, 'Keine Fragen in dieser Auswahl.') : null,
        items.map(function (it) { return detail(it); })
      )
    ], '#ergTitel');
    // Position der Detailliste ist egal; Fokus auf Titel
  }

  function detail(it) {
    var q = D.fragen[it.i], a = st.answers[it.i];
    function txt(list) { return list.map(function (oi) { return q.optionen[oi]; }); }
    var gew = q.typ==='gap'?(a[0]?[a[0]]:null):a.length?txt(a.filter(Number.isInteger)):null;
    var rich = txt(q.richtig);
    var quelle = q.quelle;
    var node = h('article', { class: 'rb ' + it.status, 'data-status': it.status, 'data-nr': it.i + 1 },
      h('p', { class: 'rb-kopf' }, h('span', { class: 'badge ' + it.status }, LABEL[it.status]), ' Frage ' + (it.i + 1) + ' von ' + N),
      h('p', { class: 'q' }, q.frage),markButton(q),h('a',{class:'klein',href:'kontakt.html?frage='+encodeURIComponent(q.id)},'Frage melden'),
      q.visual ? h('div', { class: 'visual klein-visual', role: 'img', 'aria-label': q.visualAlt || 'Abbildung zur Frage' }) : null,
      h('p', null, h('strong', null, 'Deine Antwort: '), gew ? listOrText(gew) : 'Keine Antwort ausgewählt.'),
      h('p', null, h('strong', null, 'Richtige Antwort: '), listOrText(rich)),
      h('p', null, h('strong', null, 'Erklärung: '), q.erklaerung),
      quelle ? h('p', { class: 'quelle' }, h('strong', null, 'Quelle: '),
        quelle.url ? h('a', { href: quelle.url, target: '_blank', rel: 'noopener noreferrer' }, quelle.name) : quelle.name,
        q.rechtsgrundlage ? (' · Rechtsgrundlage: ' + q.rechtsgrundlage) : '') : null
    );
    if (q.visual) {
      var v = node.querySelector('.visual');
      v.innerHTML = q.visual;
      var svg = v.querySelector('svg');
      if (svg) { svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false'); }
    }
    return node;
  }
  function listOrText(arr) {
    if (arr.length === 1) { return arr[0]; }
    return h('ul', { class: 'liste' }, arr.map(function (t) { return h('li', null, t); }));
  }

  document.addEventListener('keydown',function(e){if(!st||st.phase!=='frage'||e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|SELECT|TEXTAREA|BUTTON|A)$/.test(e.target.tagName)||session.duel||session.survival)return;if(e.key==='ArrowRight'&&st.cur<N-1){e.preventDefault();st.cur++;viewFrage();}if(e.key==='ArrowLeft'&&st.cur>0){e.preventDefault();st.cur--;viewFrage();}});
  /* Start */
  viewIntro();
})();
