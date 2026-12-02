import { api, element } from './api.js';
import { slots, slotNames, dateKey, dateFromKey, addDays, weekStart, readableDate, readableTime, cookingStart, nextMeal, matchesTime } from './dates.js';

const dishGrid = document.querySelector('#dish-grid');
const dishForm = document.querySelector('#dish-form');
const dishDialog = document.querySelector('#dish-dialog');
const planForm = document.querySelector('#plan-form');
const pageMessage = document.querySelector('#page-message');
const search = document.querySelector('#dish-search');
const timeFilter = document.querySelector('#time-filter');
const icons = ['🍝', '🍚', '🥘', '🥔', '🌮', '🍋'];
let state = { dishes: [], plans: [] };
let selectedDate = dateKey(new Date());
let selectedSlot = 'dinner';
let currentWeek = weekStart(new Date());
let editingDishId = null;
let editingPlanId = null;
let previewUrl = '';
let busy = false;
let confirmPending = false;

function message(selector, text, error = false) {
  const area = document.querySelector(selector);
  area.textContent = text;
  area.classList.toggle('is-error', error);
}

async function request(url, options) {
  try {
    return await api(url, options);
  } catch (error) {
    if (error.status === 401) location.assign('/login.html?expired=1');
    if (error.status === 403) {
      const session = await api('/api/auth').catch(() => null);
      if (session && !session.user) location.assign('/login.html?expired=1');
    }
    throw error;
  }
}

function setBusy(value) {
  busy = value;
  document.querySelector('#dish-submit').disabled = value;
  document.querySelector('#close-dish').disabled = value;
  document.querySelector('#cancel-dish').disabled = value;
  document.querySelector('#plan-submit').disabled = value || state.dishes.length === 0;
  document.querySelector('#remove-plan').disabled = value;
  document.querySelector('#new-plan').disabled = value;
  document.querySelector('#logout').disabled = value;
}

function confirmChange(title, copy, action) {
  confirmPending = true;
  const dialog = document.querySelector('#confirm-dialog');
  document.querySelector('#confirm-title').textContent = title;
  document.querySelector('#confirm-copy').textContent = copy;
  document.querySelector('#confirm-yes').textContent = action;
  dialog.returnValue = 'cancel';
  dialog.showModal();
  document.querySelector('#confirm-no').focus();
  return new Promise(resolve => {
    dialog.addEventListener('close', () => { confirmPending = false; resolve(dialog.returnValue === 'yes'); }, { once: true });
  });
}
document.querySelector('#confirm-yes').addEventListener('click', () => document.querySelector('#confirm-dialog').close('yes'));
document.querySelector('#confirm-no').addEventListener('click', () => document.querySelector('#confirm-dialog').close('cancel'));

function findDish(id) { return state.dishes.find(dish => dish.id === id); }
function findPlan(date, slot) { return state.plans.find(plan => plan.date === date && plan.slot === slot); }

function actionButton(label, action, id, className = 'button button-quiet') {
  const button = element('button', className, label);
  button.type = 'button';
  button.dataset.action = action;
  button.dataset.id = id;
  return button;
}

function makeCard(dish, index) {
  const card = element('article', 'dish-card');
  const art = element('div', 'dish-art');
  if (dish.photoUrl) {
    const image = element('img');
    image.src = dish.photoUrl;
    image.alt = dish.name;
    image.loading = 'lazy';
    image.addEventListener('error', () => {
      art.replaceChildren(element('span', '', icons[index % icons.length]));
      art.setAttribute('aria-label', 'Photo unavailable');
    }, { once: true });
    art.append(image);
  } else {
    art.textContent = icons[index % icons.length];
    art.setAttribute('aria-hidden', 'true');
  }
  const body = element('div', 'dish-body');
  body.append(element('h3', '', dish.name));
  body.append(element('p', '', dish.description || 'A familiar favourite from your kitchen.'));
  body.append(element('span', `time-badge${dish.prepMinutes === null ? ' unknown' : ''}`, dish.prepMinutes === null ? 'Time not provided' : `${dish.prepMinutes} min total`));
  if (dish.ingredients || dish.instructions) {
    const details = element('details', 'dish-details');
    details.append(element('summary', '', 'Recipe notes'));
    if (dish.ingredients) details.append(element('strong', '', 'Ingredients'), element('p', '', dish.ingredients));
    if (dish.instructions) details.append(element('strong', '', 'Cooking instructions'), element('p', '', dish.instructions));
    body.append(details);
  }
  const actions = element('div', 'card-actions');
  const plan = actionButton('Plan meal', 'plan', dish.id, 'button button-outline');
  const edit = actionButton('Edit', 'edit', dish.id);
  const remove = actionButton('Delete', 'delete', dish.id, 'button button-quiet danger-text');
  plan.setAttribute('aria-label', `Plan ${dish.name}`);
  edit.setAttribute('aria-label', `Edit ${dish.name}`);
  remove.setAttribute('aria-label', `Delete ${dish.name}`);
  actions.append(plan, edit, remove);
  body.append(actions);
  card.append(art, body);
  return card;
}

function renderDishes() {
  const query = search.value.trim().toLowerCase();
  const visible = state.dishes.filter(dish => dish.name.toLowerCase().includes(query) && matchesTime(dish.prepMinutes, timeFilter.value));
  document.querySelector('#dish-count').textContent = `${state.dishes.length} saved ${state.dishes.length === 1 ? 'dish' : 'dishes'}`;
  document.querySelector('#private-controls').hidden = state.dishes.length === 0;
  document.querySelector('#filter-note').hidden = state.dishes.length === 0;
  document.querySelector('#result-count').textContent = state.dishes.length ? `Showing ${visible.length} of ${state.dishes.length} dishes` : '';
  dishGrid.replaceChildren();
  if (!visible.length) {
    const empty = element('div', 'empty-state');
    empty.append(element('h3', '', state.dishes.length ? 'No dishes match' : 'Your menu starts with one dish'));
    empty.append(element('p', '', state.dishes.length ? 'Try another name or preparation-time filter.' : 'Add something you already know how to cook. A name is enough.'));
    empty.append(actionButton(state.dishes.length ? 'Clear filters' : 'Add your first dish', state.dishes.length ? 'clear-filters' : 'add', '', 'button button-primary'));
    dishGrid.append(empty);
  }
  visible.forEach((dish, index) => dishGrid.append(makeCard(dish, index)));
}

function renderNext() {
  const area = document.querySelector('#next-meal-content');
  area.replaceChildren();
  const plan = nextMeal(state.plans, state.dishes);
  if (!plan) {
    area.append(element('p', 'next-detail', 'Nothing coming up yet. Choose a dish for a day this week.'));
    return;
  }
  const dish = findDish(plan.dishId);
  area.append(element('p', 'next-dish', dish.name));
  area.append(element('p', 'next-detail', `${readableDate(plan.date)} · ${slotNames[plan.slot]} · ${plan.eatingTime ? readableTime(plan.eatingTime) : 'Eating time not set'}`));
  const start = cookingStart(plan, dish);
  if (start) area.append(element('p', 'next-detail', start));
}

function renderPlanner() {
  const last = addDays(currentWeek, 6);
  const format = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  document.querySelector('#week-label').textContent = `${format.format(currentWeek)} – ${format.format(last)}`;
  // The first supported week starts in 1999 but still includes January 1-2, 2000.
  document.querySelector('#previous-week').disabled = dateKey(addDays(currentWeek, -1)) < '2000-01-01';
  document.querySelector('#next-week').disabled = dateKey(addDays(currentWeek, 7)) > '2100-12-31';
  const picker = document.querySelector('#day-picker');
  picker.replaceChildren();
  for (let index = 0; index < 7; index += 1) {
    const day = addDays(currentWeek, index);
    const key = dateKey(day);
    const button = element('button', `day-button${key === selectedDate ? ' is-selected' : ''}`);
    button.type = 'button';
    button.dataset.date = key;
    button.disabled = key < '2000-01-01' || key > '2100-12-31';
    button.setAttribute('aria-label', readableDate(key));
    button.setAttribute('aria-pressed', String(key === selectedDate));
    button.append(element('span', 'day-name', new Intl.DateTimeFormat(undefined, { weekday: 'short' }).format(day)), element('span', 'day-number', String(day.getDate())));
    if (state.plans.some(plan => plan.date === key)) button.append(element('span', 'day-dot'));
    picker.append(button);
  }
  document.querySelector('#selected-day-heading').textContent = readableDate(selectedDate);
  const area = document.querySelector('#plan-slots');
  area.replaceChildren();
  for (const slot of slots) {
    const plan = findPlan(selectedDate, slot);
    const dish = plan ? findDish(plan.dishId) : null;
    const button = element('button', `slot-card${slot === selectedSlot ? ' is-selected' : ''}`);
    button.type = 'button';
    button.dataset.slot = slot;
    button.setAttribute('aria-label', `${slotNames[slot]}: ${dish ? dish.name : 'Nothing planned'}. Select to edit.`);
    button.append(element('span', 'slot-label', slotNames[slot]), element('strong', '', dish ? dish.name : 'Nothing planned yet'));
    if (dish) {
      button.append(element('span', 'slot-meta', plan.eatingTime ? `Eat at ${readableTime(plan.eatingTime)}` : 'Eating time not set'));
      const start = cookingStart(plan, dish);
      if (start) button.append(element('span', 'slot-meta', start));
    } else button.append(element('span', 'slot-meta', 'Choose a dish from your menu'));
    area.append(button);
  }
  const select = document.querySelector('#plan-dish');
  const previous = select.value;
  const placeholder = element('option', '', state.dishes.length ? 'Choose a dish' : 'Add a dish first');
  placeholder.value = '';
  select.replaceChildren(placeholder);
  [...state.dishes].sort((a, b) => a.name.localeCompare(b.name)).forEach(dish => {
    const option = element('option', '', dish.name);
    option.value = dish.id;
    select.append(option);
  });
  select.value = findDish(previous) ? previous : '';
  document.querySelector('#plan-submit').disabled = busy || !state.dishes.length;
}

function loadPlanForm(plan = null) {
  editingPlanId = plan ? plan.id : null;
  planForm.reset();
  planForm.elements.date.value = plan ? plan.date : selectedDate;
  planForm.elements.slot.value = plan ? plan.slot : selectedSlot;
  planForm.elements.dishId.value = plan ? plan.dishId : '';
  planForm.elements.eatingTime.value = plan ? plan.eatingTime : '';
  document.querySelector('#plan-form-title').textContent = plan ? 'Edit planned meal' : 'Plan a meal';
  document.querySelector('#plan-edit-note').textContent = plan ? 'Change the date or slot to move this meal.' : 'Choose a saved dish, then pick a day and meal slot.';
  document.querySelector('#remove-plan').hidden = !plan;
  message('#plan-form-message', state.dishes.length ? '' : 'Add a dish in My menu before planning a meal.');
  updateStartHint();
}

function updateStartHint() {
  const dish = findDish(planForm.elements.dishId.value);
  const plan = { date: planForm.elements.date.value, eatingTime: planForm.elements.eatingTime.value };
  let hint = 'An eating time and a saved preparation estimate let us suggest when to start.';
  if (dish && dish.prepMinutes === null) hint = 'This dish has no preparation estimate, so no cooking start is suggested.';
  else if (dish && plan.date && plan.eatingTime) hint = cookingStart(plan, dish);
  document.querySelector('#plan-start-hint').textContent = hint;
}

function renderAll() {
  renderDishes();
  renderPlanner();
  renderNext();
  // A dish edit can change the estimate used by an already-open planner form.
  updateStartHint();
  const planMessage = document.querySelector('#plan-form-message');
  if (state.dishes.length && planMessage.textContent === 'Add a dish in My menu before planning a meal.') {
    message('#plan-form-message', '');
  }
}

function switchView() {
  const planner = location.hash === '#planner';
  document.querySelector('#menu-view').hidden = planner;
  document.querySelector('#planner-view').hidden = !planner;
  document.querySelector('#menu-link').classList.toggle('is-active', !planner);
  document.querySelector('#planner-link').classList.toggle('is-active', planner);
  document.querySelector('#menu-link').toggleAttribute('aria-current', !planner);
  document.querySelector('#planner-link').toggleAttribute('aria-current', planner);
  if (planner) document.querySelector('#planner-link').setAttribute('aria-current', 'page');
  else document.querySelector('#menu-link').setAttribute('aria-current', 'page');
  document.title = `${planner ? 'Weekly planner' : 'Your menu'} | MyMenu`;
}

function clearPreview() {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = '';
}

function openDish(id = null) {
  if (busy) return;
  const dish = id ? findDish(id) : null;
  editingDishId = dish ? dish.id : null;
  dishForm.reset();
  clearPreview();
  for (const field of ['name', 'description', 'prepMinutes', 'ingredients', 'instructions']) {
    dishForm.elements[field].value = dish && dish[field] !== null ? dish[field] : '';
  }
  document.querySelector('.recipe-fields').open = Boolean(dish && (dish.ingredients || dish.instructions));
  const preview = document.querySelector('#photo-preview');
  preview.hidden = !dish?.photoUrl;
  if (dish?.photoUrl) preview.src = dish.photoUrl;
  else preview.removeAttribute('src');
  document.querySelector('#remove-photo-wrap').hidden = !dish?.photoUrl;
  document.querySelector('#dish-form-title').textContent = dish ? 'Edit dish' : 'Add a dish';
  document.querySelector('#dish-submit').textContent = dish ? 'Save changes' : 'Add dish';
  message('#dish-form-message', '');
  dishDialog.showModal();
  dishForm.elements.name.focus();
}

dishDialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
dishDialog.addEventListener('close', () => { clearPreview(); document.querySelector('#add-dish').focus(); });
for (const id of ['close-dish', 'cancel-dish']) document.querySelector(`#${id}`).addEventListener('click', () => { if (!busy) dishDialog.close(); });
document.querySelector('#add-dish').addEventListener('click', () => openDish());
document.querySelector('#dish-photo').addEventListener('change', event => {
  clearPreview();
  const file = event.target.files[0];
  const preview = document.querySelector('#photo-preview');
  if (file) {
    if (file.size > 5 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      message('#dish-form-message', 'Choose a JPG, PNG, or WebP image up to 5 MB.', true);
      event.target.value = '';
      const dish = findDish(editingDishId);
      preview.hidden = !dish?.photoUrl;
      if (dish?.photoUrl) preview.src = dish.photoUrl;
      else preview.removeAttribute('src');
      return;
    }
    previewUrl = URL.createObjectURL(file);
    preview.src = previewUrl;
    preview.hidden = false;
    document.querySelector('#remove-photo').checked = false;
  } else {
    const dish = findDish(editingDishId);
    preview.hidden = !dish?.photoUrl;
    if (dish?.photoUrl) preview.src = dish.photoUrl;
  }
});

dishForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (busy || !dishForm.reportValidity()) return;
  const form = new FormData(dishForm);
  if (!dishForm.elements.photo.files.length) form.delete('photo');
  setBusy(true);
  message('#dish-form-message', 'Saving your dish…');
  try {
    const { dish } = await request(editingDishId ? `/api/dishes/${editingDishId}` : '/api/dishes', { method: editingDishId ? 'PUT' : 'POST', body: form });
    state.dishes = editingDishId ? state.dishes.map(item => item.id === dish.id ? dish : item) : [...state.dishes, dish];
    const edited = Boolean(editingDishId);
    renderAll();
    dishDialog.close();
    message('#page-message', `${dish.name} ${edited ? 'updated' : 'added to your menu'}.`);
  } catch (error) {
    message('#dish-form-message', error.message, true);
  } finally { setBusy(false); }
});

dishGrid.addEventListener('click', async event => {
  const button = event.target.closest('button[data-action]');
  if (!button || busy || confirmPending) return;
  const { action, id } = button.dataset;
  if (action === 'add') { openDish(); return; }
  if (action === 'clear-filters') { search.value = ''; timeFilter.value = 'all'; renderDishes(); return; }
  if (action === 'edit') { openDish(id); return; }
  const dish = findDish(id);
  if (!dish) return;
  if (action === 'plan') {
    location.hash = 'planner';
    switchView();
    loadPlanForm();
    planForm.elements.dishId.value = dish.id;
    updateStartHint();
    planForm.elements.date.focus();
    return;
  }
  const affected = state.plans.filter(plan => plan.dishId === id).length;
  const warning = `Delete “${dish.name}”?${affected ? ` This also removes ${affected} planned ${affected === 1 ? 'meal' : 'meals'}.` : ''} This cannot be undone.`;
  if (!await confirmChange('Delete dish?', warning, 'Delete dish')) return;
  setBusy(true);
  try {
    await request(`/api/dishes/${id}`, { method: 'DELETE' });
    state.dishes = state.dishes.filter(item => item.id !== id);
    state.plans = state.plans.filter(plan => plan.dishId !== id);
    renderAll();
    loadPlanForm();
    message('#page-message', `${dish.name} deleted${affected ? ' along with its planned meals' : ''}.`);
    document.querySelector('#add-dish').focus();
  } catch (error) { message('#page-message', error.message, true); }
  finally { setBusy(false); }
});

function selectDay(date) {
  selectedDate = date;
  renderPlanner();
  loadPlanForm(findPlan(selectedDate, selectedSlot));
}
document.querySelector('#day-picker').addEventListener('click', event => {
  const button = event.target.closest('button[data-date]');
  if (button && !busy) selectDay(button.dataset.date);
});
document.querySelector('#plan-slots').addEventListener('click', event => {
  const button = event.target.closest('button[data-slot]');
  if (!button || busy) return;
  selectedSlot = button.dataset.slot;
  renderPlanner();
  loadPlanForm(findPlan(selectedDate, selectedSlot));
});
for (const [id, days] of [['previous-week', -7], ['next-week', 7]]) {
  document.querySelector(`#${id}`).addEventListener('click', () => {
    if (busy) return;
    currentWeek = addDays(currentWeek, days);
    const firstDay = dateKey(currentWeek);
    selectDay(firstDay < '2000-01-01' ? '2000-01-01' : firstDay);
  });
}
document.querySelector('#today-button').addEventListener('click', () => {
  if (busy) return;
  currentWeek = weekStart(new Date());
  selectDay(dateKey(new Date()));
});
document.querySelector('#new-plan').addEventListener('click', () => loadPlanForm());
for (const id of ['plan-date', 'plan-dish', 'plan-time', 'plan-slot']) document.querySelector(`#${id}`).addEventListener('change', updateStartHint);

planForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (busy || confirmPending || !planForm.reportValidity()) return;
  const data = Object.fromEntries(new FormData(planForm));
  const existing = findPlan(data.date, data.slot);
  if (existing && existing.id !== editingPlanId) {
    const oldDish = findDish(existing.dishId);
    if (!await confirmChange('Replace planned meal?', `${readableDate(data.date)} · ${slotNames[data.slot]} already has ${oldDish?.name || 'a dish'}. Replace it with this meal?`, 'Replace meal')) return;
  }
  setBusy(true);
  message('#plan-form-message', 'Saving your meal…');
  try {
    const { plan } = await request(editingPlanId ? `/api/plans/${editingPlanId}` : '/api/plans', { method: 'PUT', body: JSON.stringify(data) });
    state.plans = state.plans.filter(item => item.id !== editingPlanId && !(item.date === plan.date && item.slot === plan.slot));
    state.plans.push(plan);
    selectedDate = plan.date;
    selectedSlot = plan.slot;
    currentWeek = weekStart(dateFromKey(plan.date));
    renderAll();
    loadPlanForm(plan);
    message('#plan-form-message', 'Meal saved.');
    message('#page-message', 'Your weekly plan is up to date.');
  } catch (error) { message('#plan-form-message', error.message, true); }
  finally { setBusy(false); }
});

document.querySelector('#remove-plan').addEventListener('click', async () => {
  if (!editingPlanId || busy || confirmPending) return;
  if (!await confirmChange('Remove planned meal?', 'This removes this assignment from your planner. The dish stays in your menu.', 'Remove meal')) return;
  setBusy(true);
  try {
    await request(`/api/plans/${editingPlanId}`, { method: 'DELETE' });
    state.plans = state.plans.filter(plan => plan.id !== editingPlanId);
    renderAll();
    loadPlanForm();
    message('#plan-form-message', 'Meal removed.');
  } catch (error) { message('#plan-form-message', error.message, true); }
  finally { setBusy(false); }
});

document.querySelector('#logout').addEventListener('click', async () => {
  if (busy) return;
  setBusy(true);
  try { await request('/api/auth/logout', { method: 'POST' }); location.assign('/login.html'); }
  catch (error) { message('#page-message', error.message, true); setBusy(false); }
});
search.addEventListener('input', renderDishes);
timeFilter.addEventListener('change', renderDishes);
window.addEventListener('hashchange', switchView);
// Refresh only the time-dependent preview as an open tab passes an eating time.
setInterval(renderNext, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) renderNext(); });

async function initialize() {
  document.querySelector('#retry-load').hidden = true;
  message('#page-message', 'Loading your menu…');
  try {
    const { user } = await api('/api/auth');
    if (!user) { location.replace('/login.html'); return; }
    document.querySelector('#account-email').textContent = user.email;
    state = await request('/api/menu');
    renderAll();
    loadPlanForm();
    switchView();
    document.querySelector('#workspace').hidden = false;
    message('#page-message', '');
  } catch (error) {
    message('#page-message', error.message || 'Could not load your menu. Please try again.', true);
    document.querySelector('#retry-load').hidden = false;
  }
}
document.querySelector('#retry-load').addEventListener('click', initialize);
initialize();
