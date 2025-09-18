<script lang="ts" setup>
    import MainForm from '@/components/MainForm.vue';
    import { ref } from 'vue';

    interface IContactsFormModalProps {
        checkIn?: Date | null;
        checkOut?: Date | null;
        guest?: string;
    }

    const props = defineProps<IContactsFormModalProps>();

    const emit = defineEmits(['closeModal']);
    const showThankYouMessage = ref(false);

    function formatDate(date: Date | null): string {
        if (!date) return '';
        return date.toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }

    function getInitialMessage(): string {
        if (props.checkIn && props.checkOut && props.guest) {
            return `Check-in: ${formatDate(props.checkIn)}\nCheck-out: ${formatDate(props.checkOut)}\nGuest: ${props.guest}`;
        }

        return '';
    }

    function handleFormSubmitted() {
        showThankYouMessage.value = true;
        
        // Опционально: автоматически закрыть модальное окно через некоторое время
        setTimeout(() => {
            emit('closeModal');
        }, 5000);
    }
</script>

<template>
    <div class="modal-overlay" @click="$emit('closeModal')">
        <div class="modal" @click.stop>
            <div @click="$emit('closeModal')" class="modal-close">X</div>
            
            <!-- Форма -->
            <main-form 
                v-if="!showThankYouMessage"
                :initial-message="getInitialMessage()" 
                @form-submitted="handleFormSubmitted"
                @show-thank-you-modal="handleFormSubmitted"
            ></main-form>
            
            <!-- Сообщение благодарности -->
            <template v-else>
                <p class="modal-title">Thank you!</p>
                <p class="modal-text">
                    We've received your message and will get back to you as soon as possible. Our team
                    is reviewing your inquiry, and you can expect to hear from us shortly. If you have
                    any further questions, feel free to reach out—we're always here to help!
                </p>
            </template>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../assets/styles/index.scss';

    .modal-close {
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

    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(8px);
    }

    .modal {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        max-width: 1000px;
        width: 90%;
        background: #fff;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: rem(16px);
        padding: rem(40px);

        @include media-md {
            padding: rem(20px);
        }
        
        &-title {
            @include adaptive-font(32, 18);
            font-weight: 800;
            color: #191919;
        }

        &-text {
            @include adaptive-font(18, 12);
            font-weight: 500;
            color: #191919;
        }
    }
</style>
