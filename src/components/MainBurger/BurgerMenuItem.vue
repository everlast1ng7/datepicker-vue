<script setup lang="ts">
    interface IListItem {
        path: string;
        name: string;
        action?: () => void;
    }

    interface IProps {
        listItem: IListItem;
    }

    const props = defineProps<IProps>();
    
    // Функция для сброса стилей тела при клике на пункт меню
    function resetBodyStyles() {
        document.body.style.overflow = 'auto';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.paddingRight = '';
    }
</script>

<template>
    <router-link 
        v-if="props.listItem.path" 
        :to="props.listItem.path" 
        class="burger-menu__item"
        @click="resetBodyStyles"
    >
        {{ props.listItem.name }}
    </router-link>
    <span
        v-else
        class="burger-menu__item"
        @click="props.listItem.action && props.listItem.action()"
    >
        {{ props.listItem.name }}
    </span>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .burger-menu__item {
        color: #191919;
        @include adaptive-font(22, 18);
        font-weight: 500;
        text-decoration: none;
        white-space: nowrap;
    }
</style>
