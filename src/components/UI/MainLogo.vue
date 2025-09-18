<script setup lang="ts">
    import { useRouter } from 'vue-router';
    import { Paths } from '@/router/routes';

    const router = useRouter();

    function routeHome(): void {
        router.push({ path: Paths.root });
    }

    interface IProps {
        color: string;
        position?: string;
        isOpenBurger?: boolean;
    }

    const props = withDefaults(defineProps<IProps>(), {
        position: 'center',
        isOpenBurger: false
    });
</script>

<template>
    <p class="logo" @click="routeHome" :class="{ 'logo--open': props.isOpenBurger }">EXPLORER</p>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .logo {
        cursor: pointer;
        color: v-bind(color);
        text-align: v-bind(position);
        @include adaptive-font(32, 26);
        font-style: italic;
        font-weight: 700;
        font-family: 'Montserrat Alternates', sans-serif;

        &--open {
            color: #f34c3f;
        }
    }
</style>
