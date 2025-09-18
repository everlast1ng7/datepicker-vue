<script setup lang="ts">
    import DestinationItem from '@/components/MainPage/DestinationSection/DestinationItem.vue';

    interface IList {
        img: string;
        title: string;
        description: string;
    }

    interface IProps {
        list: IList[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="list">
        <destination-item
            v-for="item in props.list"
            :key="item.title"
            :item="item"
        ></destination-item>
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
