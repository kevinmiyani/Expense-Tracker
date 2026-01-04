import { FontFamily } from "./fonts";
import { iOS_Device, ResponsiveSizeWp } from "./responsive";

export const COLOR = {
    WHITE: 'rgba(255,255,255,1)',
    WHITE_10: 'rgba(255,255,255,0.1)',
    WHITE_20: 'rgba(255,255,255,0.2)',
    WHITE_30: 'rgba(255,255,255,0.3)',
    WHITE_40: 'rgba(255,255,255,0.4)',
    WHITE_50: 'rgba(255,255,255,0.5)',
    WHITE_60: 'rgba(255,255,255,0.6)',
    WHITE_70: 'rgba(255,255,255,0.7)',
    WHITE_80: 'rgba(255,255,255,0.8)',
    WHITE_90: 'rgba(255,255,255,0.9)',

    BLACK: 'rgba(0,0,0,1)',
    BLACK_10: 'rgba(0,0,0,0.1)',
    BLACK_20: 'rgba(0,0,0,0.2)',
    BLACK_30: 'rgba(0,0,0,0.3)',
    BLACK_40: 'rgba(0,0,0,0.4)',
    BLACK_50: 'rgba(0,0,0,0.5)',
    BLACK_60: 'rgba(0,0,0,0.6)',
    BLACK_70: 'rgba(0,0,0,0.7)',
    BLACK_80: 'rgba(0,0,0,0.8)',
    BLACK_90: 'rgba(0,0,0,0.9)',

    TRANSPARANT: 'rgba(0,0,0,0)',

    PRIMARY: 'rgba(24,24,24,1)',
    SECONDARY: 'rgba(137,184,49,1)',
    SECONDARY_10: 'rgba(137,184,49,0.1)',
    SECONDARY_30: 'rgba(137,184,49,0.3)',
    SECONDARY_LIGHT: 'rgba(175,233,58,1)',

    TOMETO: 'rgba(189,62,63,1)',
    TOMETO_LIGHT: 'rgba(241,80,78,1)',

    GREEN: 'rgba(29,168,79,1)',
    GREEN_50: 'rgba(29,168,79,0.5)',
    RED: 'rgba(228,32,83,1)',
    RED_50: 'rgba(228,32,83,0.5)',

    GREY: 'rgba(43,43,43,1)',
    GREY_2: 'rgba(72,72,72,1)',
    GREY_3: 'rgba(34,34,34,1)',
    LIGHTGREY: 'rgba(107,107,107,1)',
    LIGHTGREY_2: 'rgba(210,210,210,1)',

    SPLITLABEL: '#7B3FF2',
}

export const GRADIENTCOLOR = {
    WALLET_CARD: [COLOR.GREY_3, COLOR.PRIMARY],
}

export const CALANDER_THEME = {
    // ====== Overall Calendar Background ======
    backgroundColor: COLOR.PRIMARY,
    calendarBackground: COLOR.PRIMARY,

    // ====== Month Header ======
    monthTextColor: COLOR.LIGHTGREY_2,
    textMonthFontSize: ResponsiveSizeWp(18),
    textMonthFontFamily: FontFamily.SemiBold,
    arrowColor: COLOR.LIGHTGREY_2,
    textMonthFontWeight: iOS_Device && 'bold',
    arrowStyle: { padding: 0 },

    // ====== Day Names (Sun, Mon, etc.) ======
    textSectionTitleColor: COLOR.LIGHTGREY_2,
    textDayHeaderFontSize: ResponsiveSizeWp(12),
    textDayHeaderFontFamily: FontFamily.SemiBold,
    textDayHeaderFontWeight: iOS_Device && '600',

    // ====== Day Numbers (1, 2, 3, …) ======
    dayTextColor: COLOR.WHITE,
    textDayFontSize: ResponsiveSizeWp(13),
    textDayFontFamily: FontFamily.Medium,
    textDayHeaderFontWeight: iOS_Device && '500',

    todayTextColor: COLOR.SECONDARY_LIGHT,

    // ====== Font Overrides (optional per category) ======
    textDayFontFamily: FontFamily.Medium,
    textMonthFontFamily: FontFamily.Bold,
    textDayHeaderFontFamily: FontFamily.SemiBold,
};