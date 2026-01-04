import vectorIcons from '../helpers/vector-icons';

export const BANNER = require('../assets/images/onboard-banner.png');
export const APP_ICON = require('../assets/images/app-icon.png');

export const HOME_FILL = require('../assets/images/icons/home-fill.png');
export const SCANNER_ICON = require('../assets/images/icons/scanner-icon.png');

export const TOUCH_ID_ICON = require('../assets/images/icons/touch-id.png');
export const FACE_ID_ICON = require('../assets/images/icons/face-id.png');

export const CategoryIcon = ({ icon }) => {
    let IconSet = vectorIcons[icon?.type];
    return <IconSet name={icon?.name} size={icon?.size} color={icon?.color} />;
};
