const review = document.querySelector('.review');
const actions = review.querySelector('[data-actions]');
const statusBadge = review.querySelector('[data-status]');
const result = review.querySelector('[data-result]');
const reset = review.querySelector('[data-reset]');

actions.hidden = false;
actions.addEventListener('click', (event) => {
  const choice = event.target.closest('button[data-choice]');
  if (!choice) return;

  const revoke = choice.dataset.choice === 'revoke';
  statusBadge.textContent = 'Reviewed';
  result.textContent = revoke
    ? 'You approved removing Jamie’s editor access.'
    : 'You chose to keep Jamie’s editor access.';
  actions.hidden = true;
  reset.hidden = false;
  reset.focus({ preventScroll: true });
});

reset.addEventListener('click', () => {
  statusBadge.textContent = 'Pending';
  result.textContent = '';
  reset.hidden = true;
  actions.hidden = false;
  actions.querySelector('button').focus({ preventScroll: true });
});
