<script lang="ts" setup>
    import MainSection from '@/components/MainSection/MainSection.vue';
    import DisclaimerBlock from '@/components/DisclaimerBlock.vue';
    import HotelsList from '@/components/HotelsList.vue';

    interface IList {
        imgHotel: string;
        titleHotel: string;
        country: string;
        price: string;
        description: string;
        points: string[];
    }

    interface IProps {
        img: string;
        isDatepicker: boolean;
        title: string;

        titlePage: string;
        list: IList[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="layout">
        <MainSection :img="props.img" :isDatepicker="props.isDatepicker" :title="props.title" />
        <HotelsList :list="props.list" :titlePage="props.titlePage" />
        <disclaimer-block></disclaimer-block>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';
</style>
