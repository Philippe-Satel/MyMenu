'use strict';

// Keep references to the existing HTML. No account data or browser storage yet.
const searchInput = document.querySelector('#dish-search'); //gets the input in the search bar
const timeFilter = document.querySelector('#time-filter'); //gets the input of the dropdown menu
const cards = [...document.querySelectorAll('.dish-card')]; //gets all of the cards and sets them in an array
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');

function matchesTimeFilter(minutes, filter) {
  if (filter === 'all') return true;
  if (filter === 'unknown') return minutes === null;
  if (minutes === null) return false;
  if (filter === 'under30') return minutes < 30;
  if (filter === '30to60') return minutes >= 30 && minutes <= 60;
  if (filter === 'over60') return minutes > 60;
  return false;
}

function filterDishes() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  for (const card of cards) {
    const name = card.querySelector('h3').textContent.toLowerCase();
    // An empty attribute means unknown, rather than a zero-minute dish.
    const rawMinutes = card.dataset.prepMinutes;
    const minutes = rawMinutes === '' ? null : Number(rawMinutes);
    const matches = name.includes(query) && matchesTimeFilter(minutes, timeFilter.value);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  // textContent treats text as text, without interpreting it as HTML.
  resultCount.textContent = `Showing ${visibleCount} of ${cards.length} sample dishes`;
  emptyState.hidden = visibleCount !== 0;
}

searchInput.addEventListener('input', filterDishes);
timeFilter.addEventListener('change', filterDishes);
filterDishes();
document.querySelector('#menu-controls').hidden = false;
