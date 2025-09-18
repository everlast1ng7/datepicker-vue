<script setup lang="ts">
    import { ref, onMounted } from 'vue';
    import VariantButton from './UI/VariantButton.vue';

    interface IConsentData {
        consentShown: boolean;
        lastShownTimestamp: number;
    }

    const CONSENT_STORAGE_KEY: string = 'cookie-consent-data';
    const CONSENT_TIMEOUT_MS: number = 10 * 60 * 1000;

    const showModal = ref<boolean>(true);

    const saveConsentData = (): void => {
        const consentData: IConsentData = {
            consentShown: true,
            lastShownTimestamp: Date.now()
        };
        localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consentData));
    };

    const getConsentData = (): IConsentData | null => {
        const storedData: string | null = localStorage.getItem(CONSENT_STORAGE_KEY);
        if (!storedData) return null;

        try {
            return JSON.parse(storedData) as IConsentData;
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    };

    const shouldShowModal = (): boolean => {
        const consentData: IConsentData | null = getConsentData();

        if (!consentData) return true;

        const currentTime: number = Date.now();
        const timeSinceLastShown: number = currentTime - consentData.lastShownTimestamp;

        return timeSinceLastShown >= CONSENT_TIMEOUT_MS;
    };

    const handleCloseModal = (accepted: boolean = false): void => {
        saveConsentData();
        showModal.value = false;
        emit('closeModal', accepted);
    };

    onMounted((): void => {
        showModal.value = shouldShowModal();
    });

    const emit = defineEmits(['closeModal']);
</script>

<template>
    <div v-if="showModal" class="modal-overlay">
        <div class="modal" @click.stop>
            <p class="modal-title">Cookie Preferences</p>
            <p class="modal-text">
                Explorer uses cookies to enhance your browsing experience, personalize content, and
                analyze site traffic. By continuing to use our site, you agree to our use of
                cookies.
            </p>
            <div class="modal__buttons">
                <variant-button @click="handleCloseModal(true)" variant="primary" maxWidth="202px"
                    >Accept</variant-button
                >
                <variant-button
                    @click="handleCloseModal(false)"
                    variant="modal-deny"
                    maxWidth="150px"
                    >Deny</variant-button
                >
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../assets/styles/index.scss';

    .modal-overlay {
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        z-index: 1000;
        pointer-events: none;
    }

    .modal {
        position: absolute;
        bottom: 20px;
        left: 50%;
        transform: translate(-50%);
        max-width: 1000px;
        width: calc(100% - 40px);
        background-color: #fff;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: rem(24px);
        padding: rem(40px);
        box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
        pointer-events: auto;
        border-radius: 8px;

        @include media-md {
            padding: rem(20px);
            gap: rem(20px);
        }

        &-title {
            @include adaptive-font(28, 20);
            font-weight: 800;
            color: #191919;
            text-align: center;
        }

        &-text {
            @include adaptive-font(20, 14);
            font-weight: 500;
            color: #191919;
        }

        &__buttons {
            display: flex;
            justify-content: start;
            align-items: center;
            gap: rem(20px);
            width: 100%;

            @include media-md {
                flex-direction: column;
            }
        }
    }
</style>
