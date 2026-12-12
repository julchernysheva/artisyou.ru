const toggle=document.getElementById('list-toggle');
toggle.addEventListener('click',()=>{const show=document.body.classList.toggle('show-list');toggle.setAttribute('aria-expanded',String(show));if(show)document.getElementById('text-list').scrollIntoView({block:'start'});else window.scrollTo(0,0);});
try{await import('./app.js?v=mobile1212');}catch(error){document.body.dataset.ready='false';document.getElementById('error').hidden=false;console.error('Не удалось открыть 3D-пространство',error);}

document.fonts.ready.then(()=>{document.body.dataset.fontsReady=String(document.fonts.check('16px "IBM Plex Sans"','Праагенты Ёё')&&document.fonts.check('12px "IBM Plex Mono"','Праагенты Ёё'));});
document.getElementById('back3d').onclick=()=>{toggle.click();toggle.focus()};
