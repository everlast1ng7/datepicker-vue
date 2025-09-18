<script lang="ts" setup>
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import VariantButton from '@/components/UI/VariantButton.vue';
    import ContactsFormModal from '@/components/ContactsFormModal.vue';
    import { ref } from 'vue';

    interface IList {
        imgHotel: string;
        titleHotel: string;
        country: string;
        price: string;
        description: string;
        points: string[];
    }

    interface IProps {
        list: IList[];
        titlePage: string;
    }
    const props = defineProps<IProps>();
    const showModal = ref(false);

    const toggleModal = () => {
        showModal.value = !showModal.value;
    };
</script>

<template>
    <div class="hotels-list-section section_content_center">
        <div class="content_wrapper">
            <div class="hotels-list">
                <variant-title variant="h2" color="secondary">{{ props.titlePage }}</variant-title>
                <div class="hotels-list-grid">
                    <div class="hotel-item" v-for="item in props.list" :key="item.titleHotel">
                        <div class="hotel-item__image">
                            <img :src="item.imgHotel" alt="img" />
                        </div>
                        <p class="hotel-item__title">{{ item.titleHotel }}</p>
                        <p class="hotel-item__country">{{ item.country }}</p>
                        <p class="hotel-item__price">{{ item.price }}</p>
                        <p class="hotel-item__description">{{ item.description }}</p>
                        <div class="hotel-item__points">
                            <p
                                class="hotel-item__point"
                                v-for="point in item.points"
                                :key="point"
                            >
                                - {{ point }}
                            </p>
                        </div>
                        <variant-button variant="primary" @click="toggleModal"
                            >View Details</variant-button
                        >
                    </div>
                </div>
            </div>
        </div>
    </div>
    <contacts-form-modal v-if="showModal" @closeModal="toggleModal"></contacts-form-modal>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .hotels-list-section {
        background-color: #fafafa;
        padding-top: rem(120px);
        padding-bottom: rem(120px);

        @include media-md {
            padding-top: rem(80px);
            padding-bottom: rem(80px);
        }

        @include media-sm {
            padding-top: rem(40px);
            padding-bottom: rem(40px);
        }
    }

    .hotels-list {
        display: flex;
        flex-direction: column;
        gap: rem(40px);

        @include media-sm {
            gap: rem(20px);
        }
    }

    .hotels-list-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: rem(36px);

        @include media-md {
            grid-template-columns: repeat(1, 1fr);
            gap: rem(20px);
        }
    }

    .hotel-item {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: rem(10px);
        justify-content: space-between;

        &__image {
            width: 100%;

            img {
                max-width: 100%;
                width: 100%;
                height: auto;
            }
        }

        &__title {
            color: #191919;
            @include adaptive-font(20, 14);
            font-weight: 700;
            text-transform: uppercase;
        }

        &__country {
            color: #9a9a9a;
            @include adaptive-font(18, 12);
            font-weight: 500;
        }

        &__price {
            color: #191919;
            @include adaptive-font(18, 12);
            font-weight: 700;
        }

        &__description {
            color: #191919;
            @include adaptive-font(18, 12);
            font-weight: 500;
        }

        &__points {
            display: flex;
            flex-direction: column;
            gap: rem(5px);
        }

        &__point {
            color: #191919;
            @include adaptive-font(18, 12);
            font-weight: 500;
        }
    }
</style>
