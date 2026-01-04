const semver = require("semver");

const version = {
    android: '1.0.0',
    ios: '1.0.0',
}

exports.appLinks = {
    android: `https://play.google.com/store/apps/details?id=com.arthsetu.expensetracker`,
    ios: `https://expense-tracker-arth-setu.vercel.app/`,
}

exports.getOS = (headers) => {
    const userAgent = headers['user-agent'] || '';
    let os = 'android';

    if (/android|windows/i.test(userAgent)) os = 'android';
    else if (/iphone|ipad|ipod|mac os/i.test(userAgent)) os = 'ios';

    return os;
}

exports.getAppUpdate = async (req, res) => {
    try {
        const {
            currentVersion,
            os,
        } = req.body;

        const latestVersion = version[os];

        if (!semver.lt(currentVersion, latestVersion)) return res.status(200).json({ data: {}, message: 'No Update Found', status: false })

        const updateLink = this.appLinks[os];

        const data = {
            title: `A New Update is Here!`,
            message: `Track, manage, and save smarter your financial health just got easier!`,
            updateLink: updateLink,
            forceUpdate: true,
        }

        res.status(200).json({ data: data, message: 'Success', status: true })
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the transactions', status: false, message: 'Failed', });
    }
}