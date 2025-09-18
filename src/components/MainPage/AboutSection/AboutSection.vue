<script setup lang="ts">
    import img1 from '@/assets/img/mainPage/about-section/img1.webp';
    import img2 from '@/assets/img/mainPage/about-section/img2.webp';
    import VariantTitle from '@/components/UI/VariantTitle.vue';
</script>

<template>
    <div class="about-section section_content_center">
        <div class="content_wrapper">
            <div class="about">
                <variant-title variant="h2" color="secondary">About Us</variant-title>
                <div class="about-rows">
                    <div class="about-row">
                        <div class="about-row__image">
                            <img :src="img1" alt="img" />
                        </div>
                        <p class="about-row__text">
                            Discover the most exceptional hotels in Italy, where luxury, comfort,
                            and unforgettable experiences await. Whether you're dreaming of a
                            five-star retreat on the Amalfi Coast, a charming boutique stay in
                            Tuscany, or an elegant city escape in Rome, you'll find the perfect
                            accommodation to match your desires.
                        </p>
                    </div>
                    <div class="about-row">
                        <p class="about-row__text">
                            From iconic landmarks in Florence to hidden gems in the Italian
                            countryside, every stay is carefully selected to offer the best in
                            hospitality and style. With detailed listings, exclusive deals, and
                            personalized recommendations, planning your Italian getaway has never
                            been easier. Explore top-rated hotels and embark on your next adventure
                            with confidence and ease.
                        </p>
                        <div class="about-row__image">
                            <img :src="img2" alt="img" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .about-section {
        background-color: #fff;
        padding-top: rem(120px);
        padding-bottom: rem(120px);

        @include media-md {
            padding-top: rem(80px);
            padding-bottom: rem(80px);
        }

        @include media-sm {
            padding-bottom: rem(40px);
            padding-top: rem(40px);
        }
    }

    .about {
        display: flex;
        flex-direction: column;
        gap: rem(36px);

        @include media-sm {
            gap: rem(20px);
        }
    }

    .about-rows {
        display: flex;
        flex-direction: column;
        gap: rem(48px);

        @include media-sm {
            gap: rem(20px);
        }
    }

    .about-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: rem(20px);

        @include media-lg {
            flex-direction: column;
        }

        &:last-child {
            @include media-lg {
                flex-direction: column-reverse;
            }
        }

        &__image {
            width: 100%;
            img {
                display: block;

                @include media-lg {
                    max-width: 100%;
                    width: 100%;
                    height: auto;
                }
            }
        }

        &__text {
            color: #191919;
            @include adaptive-font(20, 14);
            font-weight: 500;
        }
    }
</style>
