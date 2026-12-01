// Calendar dates are local YYYY-MM-DD strings. Eating times are local HH:MM strings.
export const slots = ['breakfast', 'lunch', 'dinner'];
export const slotNames = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' };

export function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function dateFromKey(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day, 12);
}

export function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function weekStart(date) {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  return addDays(result, -((result.getDay() + 6) % 7));
}

export function readableDate(key) {
  return new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }).format(dateFromKey(key));
}

export function readableTime(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date(2026, 0, 1, hours, minutes));
}

export function cookingStart(plan, dish) {
  if (!plan.eatingTime || dish.prepMinutes === null) return '';
  const [hours, minutes] = plan.eatingTime.split(':').map(Number);
  const meal = dateFromKey(plan.date);
  meal.setHours(hours, minutes, 0, 0);
  const start = new Date(meal.getTime() - dish.prepMinutes * 60000);
  const time = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(start);
  return `Suggested cooking start: ${time}${dateKey(start) === plan.date ? '' : ` on ${readableDate(dateKey(start))}`}`;
}

export function nextMeal(plans, dishes, now = new Date()) {
  const today = dateKey(now);
  const orderingTimes = { breakfast: '08:00', lunch: '12:00', dinner: '18:00' };
  const upcoming = plans.filter(plan => {
    if (!dishes.some(dish => dish.id === plan.dishId) || plan.date < today) return false;
    if (plan.date > today || !plan.eatingTime) return true;
    const meal = dateFromKey(plan.date);
    const [hours, minutes] = plan.eatingTime.split(':').map(Number);
    meal.setHours(hours, minutes, 0, 0);
    return meal >= now;
  });
  // Defaults order untimed meals only. They are never displayed as actual eating times.
  upcoming.sort((a, b) => `${a.date}T${a.eatingTime || orderingTimes[a.slot]}`.localeCompare(`${b.date}T${b.eatingTime || orderingTimes[b.slot]}`));
  return upcoming[0] || null;
}

export function matchesTime(minutes, filter) {
  if (filter === 'all') return true;
  if (filter === 'unknown') return minutes === null;
  if (minutes === null) return false;
  if (filter === 'under30') return minutes < 30;
  if (filter === '30to60') return minutes >= 30 && minutes <= 60;
  if (filter === 'over60') return minutes > 60;
  return false;
}
