import { api } from './api.js';

const form = document.querySelector('#account-form');
const message = document.querySelector('#account-message');
const submit = form.querySelector('button[type="submit"]');
const register = form.dataset.mode === 'register';

async function initialize() {
  try {
    const { user } = await api('/api/auth');
    if (user) { location.replace('/app'); return; }
    submit.disabled = false;
    message.textContent = new URLSearchParams(location.search).has('expired') ? 'Your session expired. Please log in again.' : '';
  } catch {
    message.textContent = 'Could not connect to MyMenu. Check your connection and refresh the page.';
    message.classList.add('is-error');
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  if (register && form.elements.password.value !== form.elements.confirmPassword.value) {
    message.textContent = 'The passwords do not match.';
    message.classList.add('is-error');
    form.elements.confirmPassword.focus();
    return;
  }
  submit.disabled = true;
  message.classList.remove('is-error');
  message.textContent = register ? 'Creating your account…' : 'Logging in…';
  try {
    await api(`/api/auth/${register ? 'register' : 'login'}`, { method: 'POST', body: JSON.stringify({ email: form.elements.email.value, password: form.elements.password.value }) });
    location.assign('/app');
  } catch (error) {
    message.textContent = error.message;
    message.classList.add('is-error');
    if (error.status === 403) await api('/api/auth').catch(() => {});
    submit.disabled = false;
  }
});
initialize();
