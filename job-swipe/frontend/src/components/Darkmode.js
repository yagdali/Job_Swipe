// On call, allows the current theme's name to be set in storage and applied to each document element
function themeSet(themeName) {
    localStorage.setItem(`theme`, themeName)
    document.documentElement.className = themeName;
}

// Gets the theme name from local storage if it exists, and applies that name to the document elements
function themeGet() {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'darkmode') {
      themeSet('darkmode');
    } else {
      themeSet('lightmode'); // default to light
    }
  }
  

module.exports = {themeSet, themeGet}; 
