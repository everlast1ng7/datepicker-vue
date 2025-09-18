<script lang="ts" setup>
    import HeaderItem from '@/components/HeaderItem.vue';

    interface IList {
        path: string;
        name: string;
        action?: () => void;
    }

    interface IProps {
        color: string;
        menuList: IList[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="list">
        <header-item
            v-for="item in props.menuList"
            :key="item.name"
            :item="item"
            :color="props.color"
        ></header-item>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .list {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: rem(20px);
    }
</style>
