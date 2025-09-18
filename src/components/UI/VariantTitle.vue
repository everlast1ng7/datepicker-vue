<script setup lang="ts">
    interface IProps {
        variant: string;
        color?: string;
        position?: string;
    }

    const props = withDefaults(defineProps<IProps>(), {
        variant: 'h1',
        color: 'primary',
        position: 'left'
    });
</script>

<template>
    <div
        :class="[
            'title',
            `title--${props.variant}`,
            `title--${props.color}`,
            `title--${props.position}`
        ]"
    >
        <slot></slot>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .title {
        font-weight: 700;
        width: 100%;

        &--h1 {
            @include adaptive-font(80, 30);
        }

        &--h2 {
            @include adaptive-font(40, 30);
        }

        &--h3 {
            @include adaptive-font(20, 14);
        }

        &--primary {
            color: #fff;
        }

        &--secondary {
            color: #191919;
        }

        &--center {
            text-align: center;
        }

        &--right {
            text-align: right;
        }

        &--left {
            text-align: left;
        }
    }
</style>
