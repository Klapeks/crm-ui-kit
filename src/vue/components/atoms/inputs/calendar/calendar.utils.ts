import { useUiKitLocalization } from "../../../../../js";

export enum DayType {
    PRE_START = 1,
    START = 2,
    END = 3,
    BETWEEN = 4,
    SAME = 5, // START = END
}
export interface Day {
    short: number,
    timeMs: number,
    // Month interation
    moi: number,
    type?: DayType
}
export interface Month {
    name: string,
    moi: number
}

export interface CalendarData {
    years: string,
    months: Month[],
    weekdays: string[],
    days: Day[][],
}

const weekToMs = 7 * 24 * 60 * 60 * 1000;
function getMonthName(date: Date) {
    return date.toLocaleDateString('uk-UA', { month: "long" });
}
function asTime(date: Date | number): number {
    if (typeof date === "number") date = new Date(date);
    date.setMilliseconds(0);
    date.setSeconds(0);
    date.setMinutes(0);
    date.setHours(0);
    return date.getTime();
}


export const calendarUtils = {
    getDateByWeekID(weekId: number): Date {
        return new Date(weekId * weekToMs);
    },
    // Номер недели начиная с 1970
    getWeekID(date: Date): number {
        return Math.round(date.getTime() / weekToMs);
    },

    
    /** @param weekId - since 1970 */
    generateCalendar(
        weekId?: number, 
        dateFrom?: Date | number, 
        dateEnd?: Date | number, 
        showWeeks = 10, 
        weekShift = 1
    ): CalendarData {
        if (dateFrom) dateFrom = asTime(dateFrom);
        if (dateEnd) dateEnd = asTime(dateEnd);
        if (dateFrom && dateEnd && dateEnd < dateFrom) {
            const t = dateEnd;
            dateEnd = dateFrom;
            dateFrom = t;
        }
        const todayMs = asTime(new Date());

        const date: Date = !weekId ? new Date() 
            : calendarUtils.getDateByWeekID(weekId);
        if (!weekId) date.setDate(1);


        const weekArray: Day[][] = [];
        let months: Month[] = [];

        date.setDate(date.getDate() - date.getDay() + weekShift);
        const fromDate = new Date(date.getTime());
        // let moi = 1;
        months.push({ name: getMonthName(fromDate), moi: 1 + fromDate.getMonth() % 4 });

        function getDayType(date: Date): DayType | undefined {
            const ms = date.getTime();
            const sms = asTime(ms);
            if (!dateFrom) return undefined;
            if (!dateEnd) {
                if (dateFrom === sms) return DayType.PRE_START;
                return undefined;
            }
            if (dateFrom === sms) {
                return dateFrom === dateEnd ? DayType.SAME : DayType.START;
            }
            if (dateEnd === sms) return DayType.END;
            if ((dateFrom as number) < ms && ms < (dateEnd as number)) return DayType.BETWEEN;
            return undefined;
        }

        for (let i = 0; i < showWeeks; i++) {
            const dayArray: Day[] = []
            for (let j = 0; j < 7; j++) {
                let dayMoi = asTime(date.getTime());
                if (todayMs > dayMoi) dayMoi = 1 + date.getMonth() % 4;
                else if (todayMs < dayMoi) dayMoi = -(1 + date.getMonth() % 4);
                else dayMoi = 0;

                if (todayMs) dayArray.push({
                    short: date.getDate(),
                    timeMs: date.getTime(),
                    moi: dayMoi,
                    type: getDayType(date)
                });
                date.setDate(date.getDate() + 1);
                if (date.getDate() === 1) {
                    months.push({
                        name: getMonthName(date),
                        moi: 1 + date.getMonth() % 4
                    });
                }
            }
            weekArray.push(dayArray)
        }

        const weekdays = [
            useUiKitLocalization('calendar.weekdays.short.sunday'),
            useUiKitLocalization('calendar.weekdays.short.monday'),
            useUiKitLocalization('calendar.weekdays.short.tuesday'),
            useUiKitLocalization('calendar.weekdays.short.wednesday'),
            useUiKitLocalization('calendar.weekdays.short.thursday'),
            useUiKitLocalization('calendar.weekdays.short.friday'),
            useUiKitLocalization('calendar.weekdays.short.saturday'),
        ];
        for (let i = 0; i < weekShift; i++) weekdays.push(weekdays.shift()!);

        let years = `${fromDate.getFullYear()}`;
        if (fromDate.getFullYear() !== date.getFullYear()) {
            years += ` – ${date.getFullYear()}`;
        }
        if (months.length >= 3 && showWeeks <= 6) months = [months[1]];
        if (months.length >= 4) months = [months[1], months[2]];
        return {
            years,
            months,
            weekdays,
            days: weekArray
        }
    }
}