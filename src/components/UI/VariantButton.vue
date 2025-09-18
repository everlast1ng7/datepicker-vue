<script setup lang="ts">
    const emit = defineEmits(['click']);

    interface IProps {
        variant: string;
        type?: 'button' | 'submit' | 'reset';
        maxWidth?: string;
    }

    const props = withDefaults(defineProps<IProps>(), {
        variant: 'primary',
        type: 'button',
        maxWidth: '207px'
    });
</script>

<template>
    <button
        :type="props.type"
        @click="emit('click')"
        :class="['button', `button--${props.variant}`]"
    >
        <slot></slot>
    </button>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .button {
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        width: 100%;
        height: 64px;
        outline: none;
        cursor: pointer;
        padding: rem(10px);
        @include adaptive-font(20, 16);
        border-radius: 4px;
        font-weight: 700;

        @include media-md {
            height: 52px;
        }

        &--primary {
            background-color: #f34c3f;
            color: #fff;
            max-width: v-bind(maxWidth);
            border: none;

            @include media-md {
                max-width: 100%;
            }

            &:hover {
                background-color: #ff685c;
            }
        }

        &--modal-deny {
            border-radius: 4px;
            border: 1px solid #f34c3f;
            background-color: #fff;
            max-width: v-bind(maxWidth);
            color: #f34c3f;

            @include media-md {
                max-width: 100%;
            }

            &:hover {
                background-color: #f34c3f;
                color: #fff;
            }
        }
    }
</style>
