const { appLinks, getOS } = require('./appVersionController');

exports.getUserById = async (req, res) => {
    try {
        const os = getOS(req.headers);
        const applink = appLinks[os];
        return res.redirect(applink);
    } catch (error) {
        return res.redirect(appLinks['android']);
    }
}