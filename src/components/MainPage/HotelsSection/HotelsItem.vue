<script setup lang="ts">
    import VariantButton from '@/components/UI/VariantButton.vue';

    interface IList {
        img: string;
        title: string;
        description: string;
        link: string;
    }

    interface IProps {
        item: IList;
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="item">
        <div class="item-img">
            <img :src="props.item.img" alt="img" />
        </div>
        <p class="item-title">{{ props.item.title }}</p>
        <p class="item-description">{{ props.item.description }}</p>
        <variant-button variant="primary" @click="$router.push(props.item.link)"
            >View More</variant-button
        >
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .item {
        display: flex;
        flex-direction: column;
        gap: rem(20px);
        justify-content: space-between;
        width: 100%;

        &-img {
            width: 100%;

            img {
                display: block;
                max-width: 100%;
                width: 100%;
                height: auto;
            }
        }

        &-title {
            color: #191919;
            @include adaptive-font(20, 14);
            font-weight: 700;
            text-transform: uppercase;
        }

        &-description {
            color: #191919;
            @include adaptive-font(18, 12);
            font-weight: 500;
        }
    }
</style>
