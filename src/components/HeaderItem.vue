<script lang="ts" setup>
    interface IList {
        path: string;
        name: string;
        action?: () => void;
    }

    interface IProps {
        item: IList;
        color: string;
    }

    const props = defineProps<IProps>();
</script>

<template>
    <router-link v-if="props.item.path" :to="props.item.path" class="item">
        {{ props.item.name }}
    </router-link>
    <span
        v-else
        class="item"
        @click="props.item.action && props.item.action()"
        style="cursor: pointer"
    >
        {{ props.item.name }}
    </span>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .item {
        color: v-bind('props.color');
        font-weight: 500;
        @include adaptive-font(18, 16);
        text-decoration: none;
    }
</style>
