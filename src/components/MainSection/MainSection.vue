<script setup lang="ts">
    import HeaderBlock from '@/components/HeaderBlock.vue';
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import DatepickerBlock from '@/components/DatepickerBlock.vue';

    import { ref } from 'vue';

    const isMenuOpen = ref<boolean>(false);

    function handleBurgerChange(state: boolean): void {
        isMenuOpen.value = state;
    }

    interface IProps {
        img: string;
        isDatepicker: boolean;
        title: string;
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div
        :class="[
            props.isDatepicker ? 'main-section-primary' : 'main-section-secondary',
            'section_content_center',
            {
                'main-section-primary--open': isMenuOpen,
                'main-section-secondary--open': isMenuOpen
            }
        ]"
        :style="!isMenuOpen ? { backgroundImage: `url(${props.img})` } : {}"
    >
        <div class="content_wrapper">
            <div class="main">
                <header-block
                    variant="transparent"
                    logoColor="#fff"
                    listColor="#fff"
                    @burgerStateChange="handleBurgerChange"
                ></header-block>
                <variant-title class="main-title" variant="h1" color="primary">{{
                    props.title
                }}</variant-title>
                <datepicker-block v-if="props.isDatepicker"></datepicker-block>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .main-section-primary {
        padding-bottom: rem(137px);
        background-size: 100% 100%;
        background-repeat: no-repeat;

        @include media-md {
            padding-bottom: rem(80px);
        }

        @include media-sm {
            padding-bottom: rem(40px);
            background-size: cover;
        }

        &--open {
            background-color: #fff;
            background-image: none;
        }
    }

    .main-section-secondary {
        padding-bottom: rem(256px);
        background-size: 100% 100%;
        background-repeat: no-repeat;

        @include media-md {
            padding-bottom: rem(200px);
        }

        @include media-sm {
            padding-bottom: rem(150px);
            background-size: cover;
        }

        &--open {
            background-color: #fff;
            background-image: none;
        }
    }

    .main {
        display: flex;
        flex-direction: column;
        gap: rem(55px);

        @include media-md {
            gap: rem(30px);
        }

        &-title {
            padding-top: rem(152px);

            @include media-md {
                padding-top: rem(80px);
            }

            @include media-sm {
                padding-top: rem(40px);
            }
        }
    }
</style>
