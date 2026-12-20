'use strict';
(() => {
  const readComponent = async path => {
    const response = await fetch(path, { cache: 'no-cache' });
    if (!response.ok) throw new Error('Unable to load ' + path + ': ' + response.status);
    return response.text();
  };

  window.siteComponentsReady = Promise.all([
    readComponent('components/header.html'),
    readComponent('components/navigation.html'),
    readComponent('components/footer.html')
  ]).then(([header, navigation, footer]) => {
    const headerTarget = document.getElementById('site-header');
    const footerTarget = document.getElementById('site-footer');
    if (!headerTarget || !footerTarget) throw new Error('Shared component mount point is missing.');

    headerTarget.innerHTML = header.replace('<!-- SITE_NAVIGATION -->', navigation);
    footerTarget.innerHTML = footer;

    const currentFile = location.pathname.split('/').filter(Boolean).pop() || 'index.html';
    document.querySelectorAll('#main-nav a').forEach(link => {
      const targetFile = (link.getAttribute('href') || '').split('/').pop();
      const active = targetFile === currentFile;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    return true;
  }).catch(error => {
    console.error('Shared website components could not be loaded:', error);
    return false;
  });
})();
