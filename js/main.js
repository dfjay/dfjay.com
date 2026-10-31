const modal = document.getElementById('gpg-modal');
const gpgText = document.getElementById('gpg-key-text');
const copyBtn = document.getElementById('gpg-copy');

document.getElementById('gpg-open').addEventListener('click', () => {
  modal.showModal();
});

document.getElementById('gpg-close').addEventListener('click', () => {
  modal.close();
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(gpgText.textContent);
    copyBtn.textContent = 'Copied!';
  } catch {
    copyBtn.textContent = 'Copy failed, select the key manually';
  }
  setTimeout(() => {
    copyBtn.textContent = 'Copy to clipboard';
  }, 2000);
});
