<script setup lang="ts">
    import FooterBlock from '@/components/FooterBlock.vue';
    import ManageConsentModal from '@/components/ManageConsentModal.vue';
    import MainSection from '@/components/MainSection/MainSection.vue';
    import img from '@/assets/img/mainPage/main-section/main-bg.webp';
    import DisclaimerBlock from '@/components/DisclaimerBlock.vue';
    import AboutSection from '@/components/MainPage/AboutSection/AboutSection.vue';
    import HotelsSection from '@/components/MainPage/HotelsSection/HotelsSection.vue';
    import ReviewsSection from '@/components/MainPage/ReviewsSection/ReviewsSection.vue';
    import DestinationSection from '@/components/MainPage/DestinationSection/DestinationSection.vue';
</script>

<template>
    <div class="main-page">
        <main-section
            :isDatepicker="true"
            :img="img"
            title="Discover the best hotels in Italy"
        ></main-section>
        <about-section></about-section>
        <hotels-section></hotels-section>
        <reviews-section></reviews-section>
        <destination-section></destination-section>
        <disclaimer-block></disclaimer-block>
        <footer-block></footer-block>
        <manage-consent-modal></manage-consent-modal>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';
</style>
