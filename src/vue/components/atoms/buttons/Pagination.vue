<template>
    <div class="pagination">
        <div v-for="page in pagesTillNow()" :key="page" 
        :class="{ active: pageNow === page }" 
        @click="selectPage(page)">
            <p v-if="page === '+1'">{{ '>' }}</p>
            <p v-else-if="page === '-1'">{{ '<' }}</p>
            <p v-else-if="page==='max'">{{ maxPages }}</p>
            <p v-else-if="page==='first'">1</p>
            <p v-else>{{ page }}</p>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

type PageSelector = number | "+1" | "-1" | "max" | "first";

export default defineComponent({
    name: "Pagination",
    props: {
        pageNow: { type: Number, required: true },
        maxPages: { type: Number, required: true },
        pagesShowed: { type: Number, default: 9 },
    },
    setup: () => ({
    }),
    methods: {
        // pagesShowed() {
        //     if (this.maxPagesShowed) return this.maxPagesShowed;
        //     if (this.adaptation.isMobileMedium) return 3;
        //     if (this.adaptation.isMobileLarge) return 5;
        //     if (this.adaptation.isTablet) return 7;
        //     return 9;
        // },
        pagesTillNow(): PageSelector[] {
            const now = this.pageNow;
            const max = this.maxPages;
            const limit = this.pagesShowed;
            const halfLimit = Math.floor(limit / 2);
            const arr: PageSelector[] = [];

            if (max <= limit) {
                for (let i = 1; i <= max; i++) {
                    arr.push(i);
                }
                return arr;
            }
            if (now - halfLimit <= 0) {
                for (let i = 1; i <= limit; i++) {
                    arr.push(i);
                }
            }
            else if (now - halfLimit + limit > max) {
                for (let i = 0; i < limit; i++) {
                    arr.unshift(max - i);
                }
            }
            else for (let i = 0; i < limit; i++) {
                arr.push(now + i - halfLimit);
            }
            arr.unshift('first', "-1");
            arr.push("+1", 'max')
            return arr;
        },
        selectPage(page: PageSelector) {
            if (page === "+1") page = this.pageNow + 1;
            if (page === "-1") page = this.pageNow - 1;
            if (typeof page == 'number') {
                if (page <= 0 || page > this.maxPages) return;
            }
            if (page === "max") page = this.maxPages;
            if (page === "first") page = 1;
            this.$emit("selectPage", page);
        }
    },
    emits: {
        selectPage: (page: number) => true
    }
})
</script>

<style scoped lang="scss">
@import '../../../../../functions.scss';

.pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.1);
    border-radius: var(--border-radius);
    padding: 0 5px;

    div {
        display: flex;
        justify-content: center;
        align-items: center;
        margin: 0 2px;
        border-radius: 50%;
        width: 30px;
        height: 30px;
        text-align: center;
        cursor: pointer;
        white-space: nowrap;
        @include unselectable();

        &:hover {
            color: var(--main-color);
        }

        &.active {
            background-color: var(--main-color);
            color: white;
        }
    }
}
</style>