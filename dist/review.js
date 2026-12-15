const review = document.querySelector('.review');
if (!review) throw new Error('Vespera preview is unavailable.');
const actions = review.querySelector('[data-actions]');
const statusBadge = review.querySelector('[data-status]');
const permission = review.querySelector('[data-permission]');
const recommendation = review.querySelector('[data-recommendation]');
const result = review.querySelector('[data-result]');
const reset = review.querySelector('[data-reset]');

if (!actions) {
  // The homepage uses a static product preview. The interactive review belongs on the product page.
} else {
actions.hidden = false;
actions.addEventListener('click', (event) => {
  const choice = event.target.closest('button[data-choice]');
  if (!choice) return;

  const removed = choice.dataset.choice === 'revoke';
  statusBadge.textContent = removed ? 'Access removed' : 'Access kept';
  permission.textContent = removed ? 'None' : 'Editor';
  result.textContent = removed
    ? 'Jamie can no longer open the Meridian workspace in this demo.'
    : 'Jamie can still edit the Meridian workspace in this demo.';
  recommendation.hidden = true;
  actions.hidden = true;
  reset.hidden = false;
  reset.focus({ preventScroll: true });
});

reset.addEventListener('click', () => {
  statusBadge.textContent = 'Decision needed';
  permission.textContent = 'Editor';
  result.textContent = '';
  recommendation.hidden = false;
  reset.hidden = true;
  actions.hidden = false;
  actions.querySelector('button').focus({ preventScroll: true });
});
}
