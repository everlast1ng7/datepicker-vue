<script setup lang="ts">
    import MainLogo from '@/components/UI/MainLogo.vue';
    import MainBurger from '@/components/MainBurger/MainBurger.vue';
    import BurgerMenu from '@/components/MainBurger/BurgerMenu.vue';
    import HeaderList from '@/components/HeaderList.vue';
    import ContactsFormModal from '@/components/ContactsFormModal.vue';

    import { Paths } from '@/router/routes';

    import { ref, computed, watch, watchEffect } from 'vue';

    import { useRouter, useRoute } from 'vue-router';

    const router = useRouter();
    const route = useRoute();

    interface IProps {
        variant: string;
        logoColor: string;
        listColor: string;
    }

    const props = defineProps<IProps>();

    const emit = defineEmits(['burgerStateChange']);

    const showContactModal = ref<boolean>(false);

    function toggleContactModal(): void {
        showContactModal.value = !showContactModal.value;
    }

    interface INavList {
        path: string;
        name: string;
        action?: () => void;
    }

    const burgerMenuList = computed<INavList[]>(() => [
        { path: Paths.root, name: 'Home' },
        { path: Paths.businessHotelsPage, name: 'Business Hotels' },
        { path: Paths.affordableHotelsPage, name: 'Affordable Hotels' },
        { path: Paths.casinoHotelsPage, name: 'Casino Hotels' },
        { path: Paths.featuredHotelsPage, name: 'Featured Hotels' },
        { path: Paths.aboutPage, name: 'About Us' },
        { path: '', name: 'Contact Us', action: toggleContactModal }
    ]);

    let isOpenBurger = ref<boolean>(false);

    const headerElement = ref<HTMLElement | null>(null);

    function toggleMenu(): void {
        isOpenBurger.value = !isOpenBurger.value;
        emit('burgerStateChange', isOpenBurger.value);
        
        // Явно установим стиль скролла в зависимости от состояния
        document.body.style.overflow = isOpenBurger.value ? 'hidden' : 'auto';
    }

    watch(
        (): boolean => isOpenBurger.value,
        (newValue: boolean): void => {
            // Устанавливаем стиль overflow и сбрасываем другие потенциально блокирующие стили
            document.body.style.overflow = newValue ? 'hidden' : 'auto';
            
            if (!newValue) {
                // Сбросим все потенциально блокирующие стили при закрытии меню
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.width = '';
            }
        }
    );

    watchEffect(() => {
        const windowSize: number = window.innerWidth;
        const header: HTMLElement | null = headerElement.value;

        if (header && windowSize > 0) {
            const height: number = header.clientHeight;
            document.documentElement.style.setProperty('--header-height', `${height}px`);
        }
    });

    watch(
        (): string => route.path,
        (): void => {
            if (isOpenBurger.value) {
                isOpenBurger.value = false;
                document.body.style.overflow = 'auto';
            }
        }
    );
</script>

<template>
    <div
        ref="headerElement"
        :class="[
            'header-section',
            { section_content_center: props.variant === 'color' },
            `header-section--${props.variant}`,
            { 'header-section--open': isOpenBurger }
        ]"
    >
        <div class="content_wrapper">
            <div class="header">
                <main-logo :color="props.logoColor" :isOpenBurger="isOpenBurger"></main-logo>
                <header-list
                    class="header-list"
                    :menuList="burgerMenuList"
                    :color="props.listColor"
                ></header-list>
                <main-burger @click="toggleMenu" :isOpenBurger="isOpenBurger"></main-burger>
                <burger-menu v-if="isOpenBurger" :burgerMenuList="burgerMenuList"></burger-menu>
                <contacts-form-modal
                    v-if="showContactModal"
                    @closeModal="toggleContactModal"
                ></contacts-form-modal>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .header-section {
        padding-top: rem(24px);
        padding-bottom: rem(24px);

        &--transparent {
            background-color: transparent;
        }

        &--color {
            background-color: #fafafa;
        }

        &--open {
            background-color: #fff;
        }

        @include media-md {
            padding-top: rem(20px);
            padding-bottom: rem(20px);
        }
    }

    .header {
        display: flex;
        flex-direction: column;
        gap: rem(20px);

        @include media-lg {
            gap: 0;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
        }

        &-list {
            @include media-lg {
                display: none;
            }
        }
    }
</style>
