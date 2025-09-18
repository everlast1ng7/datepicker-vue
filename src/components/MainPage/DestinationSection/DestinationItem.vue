<script setup lang="ts">
    import VariantButton from '@/components/UI/VariantButton.vue';
    import ContactsFormModal from '@/components/ContactsFormModal.vue';

    import { ref } from 'vue';

    interface IList {
        img: string;
        title: string;
        description: string;
    }

    interface IProps {
        item: IList;
    }

    const props = defineProps<IProps>();

    const showModal = ref<boolean>(false);

    function toggleModal(): void {
        showModal.value = !showModal.value;
    }
</script>

<template>
    <div class="item">
        <div class="item-img">
            <img :src="props.item.img" alt="img" />
        </div>
        <p class="item-title">{{ props.item.title }}</p>
        <p class="item-description">{{ props.item.description }}</p>
        <variant-button variant="primary" @click="toggleModal"> View Details </variant-button>
        <contacts-form-modal v-if="showModal" @closeModal="toggleModal"></contacts-form-modal>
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
