export const THEME_KEY = 'bh-theme'

/** Runs before the page is drawn, so nobody who chose yellow sees a flash of dark. Its parent is the page's root element. */
export const themeScript = `try{if(localStorage.getItem('${THEME_KEY}')==='gold')document.currentScript.parentElement.dataset.theme='gold'}catch(e){}`
