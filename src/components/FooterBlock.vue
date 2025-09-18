<script setup lang="ts">
    import MainLogo from '@/components/UI/MainLogo.vue';
    import { Paths } from '@/router/routes';
    import ContactsFormModal from '@/components/ContactsFormModal.vue';
    import { ref } from 'vue';

    const toggleModal = () => {
        showModal.value = !showModal.value;
    };

    const showModal = ref(false);
</script>

<template>
    <div class="footer-section section_content_center">
        <div class="content_wrapper">
            <div class="footer">
                <div class="footer-left">
                    <p class="footer-left__contact">
                        School Road Arborfield, Reading, RG2 9NX, United Kingdom
                    </p>
                    <p class="footer-left__contact">(0046) 443 5085</p>
                    <p class="footer-left__contact footer-left__contact--email">
                        support@explorerwiz.com
                    </p>
                </div>
                <div class="footer-logo">
                    <main-logo position="center" color="#F34C3F"></main-logo>
                </div>
                <div class="footer-right">
                    <router-link class="footer-right__link" :to="Paths.privacyPolicyPage"
                        >Privacy Policy</router-link
                    >
                    <router-link class="footer-right__link" :to="Paths.termsAndConditionsPage"
                        >Terms and Conditions</router-link
                    >
                    <router-link class="footer-right__link" :to="Paths.disclaimerPage"
                        >Disclaimer</router-link
                    >
                    <p class="footer-right__link" @click="toggleModal">Contact Us</p>
                    <router-link class="footer-right__link" :to="Paths.aboutPage"
                        >About Us</router-link
                    >
                </div>
            </div>
            <ContactsFormModal v-if="showModal" @closeModal="toggleModal"></ContactsFormModal>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .footer-section {
        background-color: #fff;
        padding-top: rem(80px);
        padding-bottom: rem(80px);

        @include media-md {
            padding-bottom: rem(40px);
            padding-top: rem(40px);
        }
    }

    .footer {
        display: flex;
        justify-content: space-between;
        gap: rem(20px);

        @include media-md {
            flex-direction: column;
            gap: rem(40px);
        }

        &-left {
            display: flex;
            flex-direction: column;
            gap: rem(20px);
            justify-content: space-between;
            flex: 1;

            &__contact {
                @include adaptive-font(18px, 14px);
                font-weight: 500;
                color: #191919;

                &--email {
                    color: #F34C3F;
                    text-decoration: underline;
                    cursor: pointer;
                }
            }
        }

        &-logo{
            display: flex;
            flex-direction: column;
            justify-content: start;
            flex: 1;
        }

        &-right {
            display: flex;
            flex-direction: column;
            gap: rem(12px);
            flex: 1;

            &__link {
                color: #191919;
                text-decoration: none;
                font-weight: 500;
                @include adaptive-font(18px, 14px);
                text-align: right;

                @include media-md {
                    text-align: left;
                }
            }
        }
    }
</style>
