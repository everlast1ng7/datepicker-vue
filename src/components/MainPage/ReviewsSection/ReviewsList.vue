<script setup lang="ts">
    import ReviewsItem from '@/components/MainPage/ReviewsSection/ReviewsItem.vue';

    interface IList {
        description: string;
        name: string;
        id: number;
    }

    interface IProps {
        list: IList[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="list">
        <reviews-item v-for="item in props.list" :key="item.id" :item="item"></reviews-item>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .list {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: rem(36px);

        @include media-md {
            grid-template-columns: repeat(1, 1fr);
            gap: rem(20px);
        }
    }
</style>
