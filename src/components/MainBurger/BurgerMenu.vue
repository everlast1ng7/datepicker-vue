<script setup lang="ts">
    import BurgerMenuList from '@/components/MainBurger/BurgerMenuList.vue';
    import { onMounted, onUnmounted, watch } from 'vue';
    import { useRoute } from 'vue-router';

    interface IBurgerMenuList {
        path: string;
        name: string;
        action?: () => void;
    }

    interface IProps {
        burgerMenuList: IBurgerMenuList[];
    }

    const props = defineProps<IProps>();
    const route = useRoute();

    // Следим за изменением маршрута
    watch(
        () => route.path,
        () => {
            // При изменении маршрута гарантированно сбрасываем стили
            resetBodyStyles();
        }
    );

    // Функция для сброса стилей тела
    function resetBodyStyles() {
        document.body.style.overflow = 'auto';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.paddingRight = '';
        document.body.classList.remove('body-noscroll');
    }

    onMounted(() => {
        // Сохраняем исходное состояние body
        document.body.style.overflow = 'hidden';
        document.body.classList.add('body-noscroll');
    });

    onUnmounted(() => {
        // Восстанавливаем состояние body при размонтировании компонента
        resetBodyStyles();
    });
</script>

<template>
    <div class="burger-menu slide-animation">
        <burger-menu-list :burgerMenuList="props.burgerMenuList"></burger-menu-list>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .burger-menu {
        position: fixed;
        top: var(--header-height, 80px);
        left: 0;
        width: 100%;
        height: calc(100% - var(--header-height, 80px));
        background-color: #fff;
        z-index: 100;
        display: flex;
        justify-content: start;
        align-items: start;
        overflow-y: auto;
        padding: rem(20px);
        
        /* Добавим динамичность для закрытия меню через CSS */
        transition: transform 0.3s ease;

        &__close {
            position: absolute;
            top: rem(20px);
            right: rem(20px);
            cursor: pointer;
            font-size: rem(32px);
            color: #c2c6cc;

            &:hover {
                color: #f34c3f;
            }
        }
    }

    /* Добавляем глобальный класс на body для обработки скроллинга */
    :global(.body-noscroll) {
        overflow: hidden !important;
    }
</style>
