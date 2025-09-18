<script setup lang="ts">
    interface IList {
        description: string;
        name: string;
        id: number;
    }

    interface IProps {
        item: IList;
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="item">
        <p class="item-text">{{ props.item.description }}</p>
        <p class="item-name">{{ props.item.name }}</p>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .item {
        width: 100%;
        background-color: #ffefee;
        padding: rem(24px);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: rem(20px);

        @include media-sm {
            padding: rem(20px);
        }

        .item-text {
            color: #191919;
            font-weight: 500;
            @include adaptive-font(18px, 12px);
        }

        .item-name {
            color: #191919;
            font-weight: 700;
            @include adaptive-font(20px, 14px);
            text-transform: uppercase;
        }
    }
</style>
