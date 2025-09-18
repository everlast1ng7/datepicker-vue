<script setup lang="ts">
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import ReviewsList from '@/components/MainPage/ReviewsSection/ReviewsList.vue';

    interface IList {
        description: string;
        name: string;
        id: number;
    }

    const list: IList[] = [
        {
            id: 1,
            description:
                'Explorer made finding the perfect luxury hotel effortless. The curated selection and in-depth reviews helped me choose a stay that truly matched my expectations. A must-use for luxury travelers!',
            name: 'Alex T.'
        },
        {
            id: 2,
            description:
                'I love how Explorer focuses only on high-end hotels. It saved me hours of research by narrowing down the best options with stunning locations, top-tier amenities, and impeccable service.',
            name: 'Emily R.'
        },
        {
            id: 3,
            description:
                'With so many luxury hotels out there, it can be overwhelming to choose the right one. Explorer provided expert insights and honest reviews, making my decision so much easier!',
            name: 'Isabelle M.'
        },
        {
            id: 4,
            description:
                'Explorer takes the guesswork out of finding a truly luxurious stay. Every recommendation feels carefully selected, and the detailed descriptions help ensure every trip is unforgettable.',
            name: 'James L.'
        }
    ];
</script>

<template>
    <div class="reviews-section section_content_center">
        <div class="content_wrapper">
            <div class="reviews">
                <variant-title variant="h2" color="secondary">Reviews</variant-title>
                <reviews-list :list="list"></reviews-list>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .reviews-section {
        background-color: #fff;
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

    .reviews {
        display: flex;
        flex-direction: column;
        gap: rem(40px);

        @include media-sm {
            gap: rem(20px);
        }
    }
</style>
