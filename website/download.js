const downloadDialog = document.querySelector('#download-dialog');
const selectedPackage = document.querySelector('#selected-package');
const downloadLinks = [...document.querySelectorAll('[data-package]')];

function showDownload(link) {
  const card = link.closest('.download-card');
  const name = card.querySelector('h3').textContent;
  const version = card.querySelector('.download-version').textContent;
  selectedPackage.textContent = `${name} · ${version}`;
  downloadDialog.showModal();
}

for (const link of downloadLinks) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showDownload(link);
  });
}

downloadDialog.querySelector('.close').addEventListener('click', () => downloadDialog.close());

const requestedPackage = new URLSearchParams(location.search).get('package');
const requestedLink = downloadLinks.find(link => link.dataset.package === requestedPackage);
if (requestedLink) showDownload(requestedLink);
