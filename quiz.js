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
  var pool = D.fragen.slice(), N = pool.length, mode = 'pruefung', timer = null, deadline = 0;
  var modes = {pruefung:'Prüfungsmodus',lernen:'Lernmodus',zeit:'Zeitprüfung',zufall:'Zufallsprüfung',fehler:'Fehlertraining'};
  var requested = new URLSearchParams(location.search).get('modus'); if(Object.prototype.hasOwnProperty.call(modes,requested)) mode=requested; if(D.id==='meister'&&mode!=='zeit')mode='pruefung';
  function stopTimer(){if(timer!==null){clearInterval(timer);timer=null;}}
  function tick(){var seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));var n=document.getElementById('quiz-clock');if(n)n.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');if(seconds===0&&st&&st.phase!=='ergebnis'){stopTimer();submitExam();}}
  function wrongPool(){var hist=window.PS_HISTORY?window.PS_HISTORY.read():[];var latest=hist.find(function(x){return x.id===D.id;});return latest?pool.filter(function(q){return (latest.wrong||[]).includes(q.id);}):[];}
  function feedback(i){var q=D.fragen[i];var node=document.getElementById('lern-feedback');if(!node)return;node.replaceChildren();if(!complete(i)){node.textContent='Bitte zuerst die Antwort vollständig eingeben.';return;}node.appendChild(h('p',null,h('strong',null,correct(q,st.answers[i])?'Richtig! ':'Noch nicht richtig. '),q.erklaerung));node.appendChild(h('p',null,'Lösung: '+q.richtig.map(function(k){return q.optionen[k];}).join(' / ')));if(q.quelle)node.appendChild(h('a',{href:q.quelle.url,target:'_blank',rel:'noopener noreferrer'},q.quelle.name));}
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
  function updateAnswerStatus(i){var sz=document.getElementById('statusZeile');if(sz)sz.replaceWith(statusLine());var chip=root.querySelector('[data-chip="'+(i+1)+'"]');if(chip){chip.className='chip '+(complete(i)?'beantwortet':'offen')+' aktuell';chip.setAttribute('aria-label','Frage '+(i+1)+', '+(complete(i)?'beantwortet':'offen')+', aktuelle Frage');}}
  function clearFeedback(){var f=document.getElementById('lern-feedback');if(f)f.replaceChildren();}
  function timerNode(){return mode==='zeit'?h('p',{class:'clock'},'Restzeit: ',h('strong',{id:'quiz-clock'},'–')):null;}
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
    root.innerHTML = '';
    append(root, nodes);
    if (firstRender) { firstRender = false; return; } // beim Laden der Seite keinen Fokus verschieben
    var f = root.querySelector(focusSel || '[data-focus]');
    if (f) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: false }); }
    window.scrollTo(0, 0);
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
    var mehr = D.fragen.some(isMulti);
    setView([
      h('div', { class: 'karte' },
        h('h2', { 'data-focus': '1' }, 'Bevor es losgeht'),
        D.beschreibung ? h('p', null, D.beschreibung) : null,
        h('ul', { class: 'liste' },
          h('li', null, h('strong', null, (D.id==='meister'?Math.min(N,100):N) + ' Fragen'), ' im Fragenpool; unterschiedliche Aufgabenformate.'),
          mehr ? h('li', null, 'Bei manchen Fragen sind ', h('strong', null, 'mehrere Antworten'), ' richtig. Das steht dann ausdrücklich bei der Frage. Eine solche Frage zählt nur, wenn du genau die richtigen Antworten auswählst.') : null,
          h('li', null, 'Jede Frage zählt 1 Punkt. Unbeantwortete Fragen zählen 0 Punkte und werden in der Auswertung extra angezeigt.'),
          h('li', null, 'Im Lern- und Fehlertraining gibt es sofortige Rückmeldung. In anderen Modi erst am Ende.'),
          h('li', null, 'Vor dem Abgeben gibt es eine Übersicht. Erst nach deiner Bestätigung bekommst du die Auswertung mit Erklärungen und Quellen.'),
          h('li', null, 'Beim Neuladen geht der laufende Versuch verloren. Ergebnisse werden nur bei freiwillig aktiviertem Lernverlauf lokal gespeichert.')
        ),
        h('p', { class: 'klein' }, 'Dies ist ein Lern- und Übungstest. Das Ergebnis ist kein amtlicher Nachweis und ersetzt keine offizielle Prüfung.'),
        h('div',{class:'mode-select'},h('label',{for:'quiz-mode'},'Modus auswählen'),h('select',{id:'quiz-mode',onchange:function(e){mode=e.target.value;}},Object.keys(modes).filter(function(k){return D.id!=='meister'||k==='pruefung'||k==='zeit';}).map(function(k){return h('option',{value:k,selected:k===mode?'selected':false},modes[k]);})),h('label',{for:'quiz-level'},'Schwierigkeitsauswahl (Fragen mit Einstufung)'),h('select',{id:'quiz-level'},h('option',{value:'alle'},'Alle Fragen'),h('option',{value:'grundlagen'},'Grundlagen'),h('option',{value:'anwendung'},'Anwendung'),h('option',{value:'vertiefung'},'Vertiefung'))),h('p',{class:'klein',id:'mode-error',role:'status'}),h('button', { type: 'button', class: 'btn', id: 'startBtn', onclick: startExam }, 'Prüfung starten')
      )
    ]);
  }

  function startExam() {
    var level=document.getElementById('quiz-level').value; var selected=mode==='fehler'?wrongPool():pool.slice(); if(level!=='alle'&&D.id!=='meister')selected=selected.filter(function(q){return (q.schwierigkeit||(q.richtig.length>1?'vertiefung':q.visual?'anwendung':'grundlagen'))===level;});
    if(!selected.length){document.getElementById('mode-error').textContent='Keine Fragen für diese Auswahl. Fehlertraining benötigt einen gespeicherten Versuch mit offenen oder falschen Fragen.';return;}
    if(D.id==='meister')selected=shuffle(selected).slice(0,100); else if(mode==='zufall'||mode==='zeit')selected=shuffle(selected).slice(0,Math.min(20,selected.length));
    D.fragen=selected;N=selected.length; stopTimer(); if(mode==='zeit'){deadline=Date.now()+N*60000;timer=setInterval(tick,250);}
    st = {
      phase: 'frage', cur: 0, answers: [], order: [], pending: false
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
        h('span', { class: 'frage-nr', 'data-focus': '1', id: 'frageNr' }, 'Frage ' + (i + 1) + ' von ' + N),
        statusLine(),mode==='zeit'?h('p',{class:'clock'},'Restzeit: ',h('strong',{id:'quiz-clock'},'–')):null),
      h('div', { class: 'balken', role: 'presentation' }, h('i', { style: 'width:' + pctDone + '%' })),
      chips(),
      h('form', { class: 'frage', onsubmit: function (e) { e.preventDefault(); } },
        h('fieldset', null,
          h('legend', { class: 'frage-text' }, q.frage), q.lernvariante?h('p',{class:'klein'},'Wiederholungsvariante zum Festigen des Wissens.'):null,
          q.visual ? h('div', { class: 'visual', role: 'img', 'aria-label': q.visualAlt || 'Abbildung zur Frage', html: null }) : null,
          q.typ==='gap'?h('p',{class:'multi-hinweis'},'Lückentext – gib deine Antwort ein.'):q.typ==='order'?h('p',{class:'multi-hinweis'},'Reihenfolge – verwende jede Antwort genau einmal.'):multi ? h('p', { class: 'multi-hinweis' }, 'Mehrere Antworten sind richtig: Wähle genau ' + q.richtig.length + ' Antworten aus.') : h('p', { class: 'multi-hinweis' }, q.typ==='tf'?'Richtig oder falsch?':'Wähle eine Antwort aus.'),
          custom||h('ul', { class: 'optionen' }, opts), (mode==='lernen'||mode==='fehler')?[h('button',{type:'button',class:'btn zweit',onclick:function(){feedback(i);}},'Antwort prüfen'),h('div',{id:'lern-feedback',class:'lern-feedback','aria-live':'polite'})]:null
        ),
        h('button', { type: 'button', class: 'btn-text', onclick: function () { st.answers[i] = []; viewFrage(); } }, 'Antwort zurücksetzen')
      ),
      h('div', { class: 'nav-reihe' },
        h('button', { type: 'button', class: 'btn zweit', id: 'zurueckBtn', disabled: i === 0 ? 'disabled' : false, onclick: function () { st.cur = i - 1; viewFrage(); } }, 'Zurück'),
        i < N - 1
          ? h('button', { type: 'button', class: 'btn', id: 'weiterBtn', onclick: function () { st.cur = i + 1; viewFrage(); } }, 'Weiter')
          : h('button', { type: 'button', class: 'btn', id: 'zurPruefungBtn', onclick: viewReview }, 'Zur Überprüfung')
      ),
      h('p', { class: 'mitte' }, h('button', { type: 'button', class: 'btn-text', id: 'reviewLink', onclick: viewReview }, 'Zur Überprüfung vor der Abgabe'))
    ]);
    if(mode==='zeit')tick(); if(st.phase==='ergebnis')return;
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
    // Nur Übersicht aktualisieren (Fokus bleibt auf der Antwort)
    var sz = document.getElementById('statusZeile');
    if (sz) { sz.replaceWith(statusLine()); }
    var chip = root.querySelector('[data-chip="' + (i + 1) + '"]');
    if (chip) {
      var done = complete(i);
      chip.className = 'chip ' + (done ? 'beantwortet' : 'offen') + ' aktuell';
      chip.setAttribute('aria-label', 'Frage ' + (i + 1) + ', ' + (done ? 'beantwortet' : 'offen') + ', aktuelle Frage');
    }
  }

  function viewReview() {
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
    st.result = evaluate();
    if(window.PS_HISTORY)window.PS_HISTORY.record({id:D.id,title:D.titel,date:new Date().toISOString(),mode:modes[mode],percent:st.result.prozent,wrong:st.result.items.filter(function(it){return it.status!=='richtig';}).map(function(it){return D.fragen[it.i].id;})});
    viewResult('alle');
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
        h('div', { class: 'prozent', id: 'ergProzent' }, pct(r.prozent) + ' %'),
        bestanden === null ? null :
          h('div', { class: 'status ' + (bestanden ? 'bestanden' : 'nicht'), id: 'ergStatus' },
            bestanden ? 'Lernziel erreicht (Grenze: ' + pct(passPercent) + ' %)' : 'Lernziel noch nicht erreicht (Grenze: ' + pct(passPercent) + ' %)'),
        h('div', { class: 'zaehler' },
          h('div', { class: 'z-gesamt' }, h('b', { id: 'ergGesamt' }, String(r.max)), 'Fragen gesamt'),
          h('div', { class: 'r' }, h('b', { id: 'ergRichtig' }, String(r.richtig)), 'richtig'),
          h('div', { class: 'f' }, h('b', { id: 'ergFalsch' }, String(r.falsch)), 'falsch'),
          h('div', { class: 'o' }, h('b', { id: 'ergOffen' }, String(r.offen)), 'nicht beantwortet')),
        h('p', { class: 'klein' }, 'Jede richtig beantwortete Frage zählt 1 Punkt, falsche und unbeantwortete Fragen zählen 0 Punkte. Das Ergebnis ist ein Lern- und Übungsergebnis und kein amtlicher Nachweis.' +
          (passPercent !== null ? ' Die Grenze von ' + pct(passPercent) + ' % ist eine Einstellung dieser Übungsseite und keine amtliche Bestehensgrenze.' : '')),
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
      h('p', { class: 'q' }, q.frage),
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

  /* Start */
  viewIntro();
})();
