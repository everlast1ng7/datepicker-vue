<script setup lang="ts">
    import VariantTitle from '@/components/UI/VariantTitle.vue';
</script>

<template>
    <div class="disclaimer-section section_content_center">
        <div class="content_wrapper">
            <div class="disclaimer">
                <variant-title variant="h2" color="primary">Disclaimer</variant-title>
                <p class="disclaimer-text">
                    Explorer made finding the perfect luxury hotel effortless. The curated selection
                    and in-depth reviews helped me choose a stay that truly matched my expectations.
                    A must-use for luxury travelers!
                    All hotel listings, prices and availability are subject to change depending on booking dates, seasonal
                    rates and hotel policies. While we strive to provide accurate and up-to
                    date information,
                    we do not guarantee the accuracy of the information presented on this site. It is recommended that
                    you confirm specific details directly with the hotel or bookin service provider before completing yourreservation. By using 
                    this site, you agree to our Terms of Service, Privacy Policy and Cookie Policy.
                </p>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .disclaimer-section {
        padding-top: rem(80px);
        padding-bottom: rem(80px);
        background-color: #f34c3f;

        @include media-md {
            padding-top: rem(40px);
            padding-bottom: rem(40px);
        }
    }

    .disclaimer {
        display: flex;
        flex-direction: column;
        gap: rem(40px);

        @include media-md {
            gap: rem(20px);
        }

        &-text {
            color: #fff;
            @include adaptive-font(18, 16);
            font-weight: 500;
        }
    }
</style>
