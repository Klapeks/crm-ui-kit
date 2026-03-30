<template>
    <div class="double-calendar" @wheel="wheel">
        <div class="upy" v-if="!hideControls">
            <button @click.stop="_weekId -= 5">❰</button>
            <div class="years">{{calendar.years}}</div> 
            <button @click.stop="_weekId += 5">❱</button>
        </div>
        <div class="inline">
            <p>{{ typeof getBigWashUiKitOptions() }} | </p>
            <p>{{ getBigWashUiKitOptions()?.theme.isLight() ? 'light' : 'dark' }} | </p>
            <p>{{ getBigWashUiKitOptions()?.theme.isDark() ? 'dark' : 'light' }} | </p>
        </div>
        <div class="months">
            <div class="month"
            v-for="(month, index) in calendar.months"
            :style="moiStyle(month.moi)">
                <span v-if="index">–</span>
                <p>{{month.name}}</p>
            </div>
        </div>
        <div class="head">
            <div v-for="day in calendar.weekdays"
            class="day"><p>{{day}}</p></div>
        </div>
        <div class="days" v-for="days in calendar.days">
            <div :class="dayClass(day)"
            v-for="day in days" 
            :style="dayStyle(day)"
            :title="asString(day)"
            @click="select(day)">
                <p>{{day.short}}</p>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { CalendarData, calendarUtils, Day, DayType } from './calendar.utils';
import { getBigWashUiKitOptions } from '../../../../options';

function moiTextColor(moi: number, isLight: boolean): string {
    if (isLight) {
        // LIGHT THEME
        switch(moi) {
        case 1: return '#e86161'; // red
        case 2: return '#5acc76'; // green
        case 3: return '#7b6ee0'; // blue
        case 4: return '#f5ea84'; // yellow
        // Disabled
        case -1: return '#F3BCBA'; // red
        case -2: return '#BAF3E3'; // green
        case -3: return '#BCBAF3'; // blue
        case -4: return '#F3D9BA'; // yellow
        default: break;
        } 
    } else {
        // DARK THEME
        switch(moi) {
        case 1: return '#F3BCBA'; // red
        case 2: return '#BAF3E3'; // green
        case 3: return '#BCBAF3'; // blue
        case 4: return '#F3D9BA'; // yellow
        // Disabled
        case -1: return '#b08786'; // red
        case -2: return '#6f968b'; // green
        case -3: return '#76759c'; // blue
        case -4: return '#a6937c'; // yellow
        default: break;
        } 
    }
    // Today?
    return 'var(--text-color)';
    /* OLD
    case 0: return '#F9DBDB'; // red
    case 1: return '#DBF9E8'; // green
    case 2: return '#DCDBF9'; // blue
    case 3: return '#F9F9DB'; // yellow
    */
}

export default defineComponent({
    name: "DoubleCalendar",
    setup: () => ({
        getBigWashUiKitOptions,
        // adaptation: useAdaptation(),
        // theme: useTheme()
    }),
    props: {
        start: Object as PropType<Date>,
        end: Object as PropType<Date>,
        showWeeks: { type: Number, default: 6 },
        pickAfterToday: Boolean,
        viewWeek: Number,
        hideControls: Boolean
    },
    data() {
        return {
            _weekId: calendarUtils.getWeekID((() => {
                const date = new Date();
                if (this.showWeeks > 6) {
                    date.setMonth(date.getMonth() - 1);
                }
                if (date.getDate() < 10) {
                    date.setMonth(date.getMonth() - 1);
                    date.setDate(10)
                } else {
                    date.setDate(1);
                }
                return date;
            })()),
        }
    },
    computed: {
        calendar(): CalendarData {
            return calendarUtils.generateCalendar(
                this.viewWeek || this._weekId, 
                this.start, this.end, 
                this.showWeeks, 1
            );
            // this.decoration.weekFromSunday ? 0 : 1); // TODO:
        }
    },
    methods: {
        wheel(event: any) {
            // if (this.adaptation.isMobileMedium) return;
            // const dy = event.deltaY;
            // if (dy < 0) this._weekId -= 1;
            // else if (dy > 0) this._weekId += 1;
        },
        moiStyle(moi: number) {
            return `--colored-text: ${moiTextColor(moi, getBigWashUiKitOptions()?.theme.isLight() || false)};`;
        },
        dayStyle(day: Day) {
            return this.moiStyle(day.moi);
        },
        dayClass(day: Day) {
            let str = 'day';
            if (day.moi === 0) str += ' today';
            else if (day.moi < 0) str += ' disabled';
            if(!day.type) return str;
            switch (day.type) {
            case DayType.PRE_START: str += ' dt-prestart'; break;
            case DayType.START: str += ' dt-start'; break;
            case DayType.END: str += ' dt-end'; break;
            case DayType.SAME: str += ' dt-same'; break;
            case DayType.BETWEEN: str += ' dt-between'; break;
            default: break;
            }
            return str;
        },
        asString(day: Day): string {
            let date = day.timeMs as Date | number;
            if (typeof date === "number") date = new Date(date);
            let str = "";
            if (day.moi === 0) str += "Сьогодні\n";
            return str + date.toLocaleDateString('uk-UA', {
                day: "numeric",
                month: "long",
                year: "numeric"
            });
        },
        select(day: Day) {
            if (!this.start) {
                if (day.moi < 0) return;
                this.$emit("selectStart", new Date(day.timeMs));
                return;
            }
            if (!this.end) {
                if (day.moi < 0) return;
                this.$emit("selectEnd", new Date(day.timeMs));
                return;
            }
            this.$emit("selectStart", undefined);
            this.$emit("selectEnd", undefined);
        }
    },
    emits: {
        selectStart: (date: Date | undefined) => true,
        selectEnd: (date: Date | undefined) => true,
    }
})
</script>

<style scoped lang="scss">
@import '../../../../../scss/Functions.scss';

.double-calendar {
    overflow: hidden;
    position: relative;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    // min-height: 300px;
    .upy {
        display: flex;
        justify-content: space-around;
        align-items: center;
        button {
            outline: none;
            border: none;
            background-color: var(--main-color);
            border-radius: var(--border-radius);
            color: white;
            font-size: 16px;
            text-align: center;
            width: 40px;
            padding-bottom: 2px;
            cursor: pointer;
            transition: background-color 100ms;
            &:hover {
                background-color: var(--main-color-op50);
            }
        }
        .years {
            font-size: 20px;
        }
    }
    .months {
        display: flex;
        justify-content: center;
        font-size: 20px;
        .month {
            display: flex;
            color: var(--colored-text);
            span {
                color: #aaa;
                padding: 0 7px;
            }
        }
    }
    .head, .days {
        @include unselectable();
        display: flex;
        justify-content: space-evenly;
        .day {
            width: 30px;
            height: 30px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
    }
    .days .day {
        cursor: pointer;
        color: var(--colored-text);
        p {z-index: 3;}
        &.today::after {
            content: ' ';
            position: absolute;
            width: 30px;
            height: 30px;
            border: 1px solid var(--main-color);
        }
        &.dt-prestart {
            border: 1px solid var(--main-color);
            border-radius: 50%;
            border-top-left-radius: 50%;
            border-bottom-left-radius: 50%;
        }
        &.dt-between::before, &.dt-start::before, &.dt-end::before {
            content: ' ';
            position: absolute;
            width: 4%;
            height: 30px;
            background-color: #227a38;
        } 
        &.dt-start::before { margin-left: calc(29px + 4%); }
        &.dt-end::before { margin-right: calc(29px + 4%); }
        &:last-child.dt-start::before {
            width: 10%;
            margin-left: calc(29px + 10%);
        }
        &:first-child.dt-end::before {
            width: 10%;
            margin-right: calc(29px + 10%);
        }
        &.dt-between::before { width: 25%; }

        &:hover {
            color: var(--main-color);
        }
        &.disabled {
            cursor: default;
            color: var(--colored-text);
        }
        &.dt-same {
            background-color: var(--main-color);
            color: white;
            border-radius: 50%;
        }
        &.dt-start {
            background-color: var(--main-color);
            border-top-left-radius: 50%;
            border-bottom-left-radius: 50%;
            color: white;
        }
        &.dt-end {
            background-color: var(--main-color);
            border-top-right-radius: 50%;
            border-bottom-right-radius: 50%;
            color: white;
        }
        &.dt-end, &.dt-start, &.today {
            z-index: 1;
        }
    }
}
</style>