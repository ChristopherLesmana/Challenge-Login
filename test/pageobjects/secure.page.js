const Page = require('./page');

class SecurePage extends Page {
   
    get messageElement () {
        return $('.post-title'); 
    }

    get btnLogout () {
        return $('.wp-block-button__link'); 
    }
}

module.exports = new SecurePage();