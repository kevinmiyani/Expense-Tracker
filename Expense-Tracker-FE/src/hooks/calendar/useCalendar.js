import moment from "moment";

export const useCalendar = (date) => {
    const year = new Date(date)?.getFullYear();
    const month = new Date(date)?.getMonth();

    const monthStart = moment([year, month]);
    const monthEnd = monthStart.clone().endOf("month");

    const daysInMonth = [];
    let day = monthStart.clone();

    while (day.isSameOrBefore(monthEnd, "day")) {
        daysInMonth.push({ day: day.clone(), active: true });
        day.add(1, "day");
    }

    const prevMonthEnd = monthStart.clone().subtract(1, "day");
    const leadingCount = prevMonthEnd.weekday();

    const leadingEmpty = [];
    for (let i = leadingCount - 1; i >= 0; i--) {
        const prevDate = prevMonthEnd.clone().subtract(i, "day");
        leadingEmpty.push({ day: prevDate, active: false });
    }

    const totalDays = leadingEmpty.length + daysInMonth.length;
    const trailingCount = totalDays % 7 === 0 ? 0 : 7 - (totalDays % 7);


    const trailingEmpty = [];
    if (trailingCount > 0) {
        const nextMonthStart = monthEnd.clone().add(1, "day");
        for (let i = 0; i < trailingCount; i++) {
            const nextDate = nextMonthStart.clone().add(i, "day");
            trailingEmpty.push({ day: nextDate, active: false });
        }
    }

    const calendarDays = [...leadingEmpty, ...daysInMonth, ...trailingEmpty];

    return {
        calendarDays,
    }
}