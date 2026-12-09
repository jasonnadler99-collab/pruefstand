/* Lokale Katalogsuche, ohne Speicherung oder Netzwerkzugriffe. */
(function () {
  'use strict';
  var bar = document.getElementById('katalog-filter');
  var search = document.getElementById('themen-suche');
  var category = document.getElementById('themen-filter');
  var status = document.getElementById('treffer');
  var empty = document.getElementById('keine-treffer');
  var cards = Array.from(document.querySelectorAll('#themen > li'));
  if (!bar || !search || !category || !status || !empty) return;
  function normalize(value) { return value.toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').trim(); }
  function filter() {
    var terms = normalize(search.value).split(/\s+/).filter(Boolean);
    var count = 0;
    cards.forEach(function (card) {
      var haystack = normalize(card.textContent);
      var visible = (!category.value || card.dataset.category === category.value) && terms.every(function (term) { return haystack.includes(term); });
      card.hidden = !visible;
      if (visible) count++;
    });
    status.textContent = count + ' von ' + cards.length + ' Prüfungen';
    empty.hidden = count !== 0;
  }
  search.addEventListener('input', filter);
  category.addEventListener('change', filter);
  var pre=new URLSearchParams(location.search).get('kategorie'); if(pre&&Array.from(category.options).some(function(o){return o.value===pre;}))category.value=pre;
  bar.hidden = false;
  filter();
}());