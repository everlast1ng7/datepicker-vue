<script setup lang="ts">
    import img1 from '@/assets/img/mainPage/topHotels-section/img1.webp';
    import img2 from '@/assets/img/mainPage/topHotels-section/img2.webp';
    import img3 from '@/assets/img/mainPage/topHotels-section/img3.webp';
    import img4 from '@/assets/img/mainPage/topHotels-section/img4.webp';
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import HotelsList from '@/components/MainPage/HotelsSection/HotelsList.vue';

    import { Paths } from '@/router/routes';

    interface IList {
        img: string;
        title: string;
        description: string;
        link: string;
    }

    const list: IList[] = [
        {
            img: img1,
            title: 'Business Hotels',
            description: 'Stay productive with modern amenities and seamless convenience.',
            link: Paths.businessHotelsPage
        },
        {
            img: img2,
            title: 'Affordable Hotels',
            description: 'Great stays at great prices: comfort that fits your budget.',
            link: Paths.affordableHotelsPage
        },
        {
            img: img3,
            title: 'casino hotels',
            description: 'Experience luxury, excitement, and world-class gaming in one place.',
            link: Paths.casinoHotelsPage
        },
        {
            img: img4,
            title: 'featured hotels',
            description: 'Handpicked stays offering exceptional service and unique experiences.',
            link: Paths.featuredHotelsPage
        }
    ];
</script>

<template>
    <div class="hotels-section section_content_center">
        <div class="content_wrapper">
            <div class="hotels">
                <variant-title variant="h2" color="secondary">Discover Top Hotels</variant-title>
                <hotels-list :list="list"></hotels-list>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .hotels-section {
        background-color: #f8f8f8;
        padding-top: rem(120px);
        padding-bottom: rem(120px);

        @include media-lg {
            padding-top: rem(80px);
            padding-bottom: rem(80px);
        }

        @include media-sm {
            padding-top: rem(40px);
            padding-bottom: rem(40px);
        }
    }

    .hotels {
        display: flex;
        flex-direction: column;
        gap: rem(40px);

        @include media-sm {
            gap: rem(20px);
        }
    }
</style>
