<script setup lang="ts">
    import HotelsItem from '@/components/MainPage/HotelsSection/HotelsItem.vue';

    interface IList {
        img: string;
        title: string;
        description: string;
        link: string;
    }

    interface IProps {
        list: IList[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="list">
        <hotels-item v-for="item in props.list" :key="item.title" :item="item"></hotels-item>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .list {
        display: flex;
        justify-content: space-between;
        gap: rem(20px);

        @include media-md {
            flex-direction: column;
        }
    }
</style>
