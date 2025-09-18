<script setup lang="ts">
    import img1 from '@/assets/img/mainPage/topDestinations/img1.webp';
    import img2 from '@/assets/img/mainPage/topDestinations/img2.webp';
    import img3 from '@/assets/img/mainPage/topDestinations/img3.webp';
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import DestinationList from '@/components/MainPage/DestinationSection/DestinationList.vue';

    interface IList {
        img: string;
        title: string;
        description: string;
    }

    const list: IList[] = [
        {
            img: img1,
            title: 'Rome',
            description:
                'The Eternal City, home to the Colosseum, the Vatican, Trevi Fountain, and countless historical landmarks.'
        },
        {
            img: img2,
            title: 'Florence',
            description:
                'The birthplace of the Renaissance, known for its museums, architecture, and artistic atmosphere.'
        },
        {
            img: img3,
            title: 'Venice',
            description: 'A city on water with romantic canals, gondolas, and unique architecture.'
        }
    ];
</script>

<template>
    <div class="destination-section section_content_center">
        <div class="content_wrapper">
            <div class="destination">
                <variant-title variant="h2" color="secondary">Discover Top Hotels</variant-title>
                <destination-list :list="list"></destination-list>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .destination-section {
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

    .destination {
        display: flex;
        flex-direction: column;
        gap: rem(40px);

        @include media-sm {
            gap: rem(20px);
        }
    }
</style>
