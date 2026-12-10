(function(){
var P={
work:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2"/>',
tax:'<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/>',
heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
home:'<path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-6h4v6"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M4 15l5-3M20 15l-5-3"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/>',
send:'<path d="M4 12l16-8-6 16-3-7z"/>',
arrow:'<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
check:'<path d="M5 12l5 5 9-10"/>',
doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
cross:'<path d="M12 4v16M4 12h16"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
baby:'<circle cx="12" cy="9" r="5"/><path d="M9 20c0-2 1.5-3 3-3s3 1 3 3"/>'
};
window.__icons=function(){document.querySelectorAll('i[data-i]:empty').forEach(function(e){e.innerHTML='<svg viewBox="0 0 24 24">'+(P[e.dataset.i]||'')+'</svg>'})};
window.__icons();
})();
