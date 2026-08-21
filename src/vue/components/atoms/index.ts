// buttons
export * from './buttons/types';
import Pagination from "./buttons/Pagination.vue";
import QuestionHover from "./buttons/QuestionHover.vue";
import SegmentPicker from "./buttons/SegmentPicker.vue";
import SegmentPickerPages from "./buttons/SegmentPickerPages.vue";

// cards
import StatisticCard from "./cards/StatisticCard.vue";

// icons
import BoxIconWrapper from "./icons/BoxIconWrapper.vue";
import IconImage from "./icons/IconImage.vue";
import OutlineIcon from "./icons/OutlineIcon.vue";
import SvgIcon from "./icons/SvgIcon.vue";
import Thermometer from "./icons/Thermometer.vue";

// inputs
export { calendarUtils } from './inputs/calendar/calendar.utils';
import DoubleCalendar from "./inputs/calendar/DoubleCalendar.vue";
import ColorPicker from "./inputs/ColorPicker.vue";
import ComponentSearchInput from "./inputs/ComponentSearchInput.vue";
import FileUploader from "./inputs/FileUploader.vue";
import LazyInput from "./inputs/LazyInput.vue";

// other
import LoadingAnimation from "./other/LoadingAnimation.vue";
import MoneyWithKop from "./other/MoneyWithKop.vue";
import SizeChanger from "./other/SizeChanger.vue";

// tables
import EasyTable from "./tables/EasyTable.vue";
import { SuperTable, type PaginableTableOptions } from "./tables/super.table";
import PaginableTable from './tables/PaginableTable.vue';

export {
    // buttons
    Pagination,
    QuestionHover,
    SegmentPicker,
    SegmentPickerPages,

    // cards
    StatisticCard,
    
    // icons
    BoxIconWrapper,
    IconImage,
    OutlineIcon,
    SvgIcon,
    Thermometer,

    // inputs
    DoubleCalendar,
    ColorPicker,
    ComponentSearchInput,
    FileUploader,
    LazyInput,

    // other
    LoadingAnimation,
    MoneyWithKop,
    SizeChanger,

    // tables
    EasyTable,
    SuperTable,
    PaginableTable,
    PaginableTableOptions,
}