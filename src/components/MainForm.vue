<script setup lang="ts">
    import { ref, reactive, onMounted } from 'vue';
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import FormField from '@/components/UI/FormField.vue';
    import VariantButton from '@/components/UI/VariantButton.vue';

    interface IFormData {
        name: string;
        email: string;
        message: string;
    }

    interface IFormValidation {
        name: boolean;
        email: boolean;
    }

    interface FormFieldInstance {
        validate: () => boolean;
    }

    interface IMainFormProps {
        initialMessage: string;
    }

    const props = withDefaults(defineProps<IMainFormProps>(), {
        initialMessage: ''
    }); 

    const emit = defineEmits(['formSubmitted', 'showThankYouModal']);

    const nameFieldRef = ref<FormFieldInstance | null>(null);
    const emailFieldRef = ref<FormFieldInstance | null>(null);

    const formData: IFormData = reactive<IFormData>({
        name: '',
        email: '',
        message: props.initialMessage || ''
    });

    onMounted(() => {
        if (props.initialMessage) {
            formData.message = props.initialMessage;
        }
    });

    const isFormValid = ref<IFormValidation>({
        name: false,
        email: false
    });

    const validateForm = (): boolean => {
        return isFormValid.value.name && isFormValid.value.email;
    };

    const handleSubmit = (event?: Event): void => {
        if (event) {
            event.preventDefault();
        }

        console.log('Submit button clicked'); // Отладка

        if (nameFieldRef.value) {
            const isNameValid: boolean = nameFieldRef.value.validate();
        }

        if (emailFieldRef.value) {
            const isEmailValid: boolean = emailFieldRef.value.validate();
        }

        if (validateForm()) {
            console.log('Form is valid, emitting showThankYouModal event'); // Отладка

            emit('formSubmitted');
            emit('showThankYouModal');

            // Очищаем форму
            formData.name = '';
            formData.email = '';
            formData.message = '';

            isFormValid.value = {
                name: false,
                email: false
            };
        }
    };

    const handleValidate = (field: keyof IFormValidation, isValid: boolean): void => {
        isFormValid.value[field] = isValid;
    };
</script>

<template>
    <div class="form-container">
        <variant-title variant="h2" color="secondary" position="left">Contacts us</variant-title>
        <form @submit="handleSubmit">
            <div class="form-container__inputs">
                <FormField
                    ref="nameFieldRef"
                    title="Name"
                    placeholder="Name"
                    :required="true"
                    type="text"
                    variant="input"
                    v-model="formData.name"
                    @validate="(isValid: boolean) => handleValidate('name', isValid)"
                ></FormField>
                <FormField
                    ref="emailFieldRef"
                    title="Email"
                    placeholder="Email"
                    :required="true"
                    type="email"
                    variant="input"
                    v-model="formData.email"
                    @validate="(isValid: boolean) => handleValidate('email', isValid)"
                ></FormField>
            </div>
            <FormField
                title="Message"
                placeholder="Message"
                type="text"
                variant="textarea"
                v-model="formData.message"
            ></FormField>
        </form>
        <variant-button
            type="submit"
            variant="primary"
            maxWidth="182px"
            @click="handleSubmit($event)"
            >Send</variant-button
        >
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .form-container {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: rem(16px);

        @include media-md {
            gap: rem(20px);
            flex-direction: column;
        }

        form {
            display: flex;
            justify-content: space-between;
            flex-direction: column;
            align-items: center;
            gap: rem(20px);
            width: 100%;

            @include media-md {
                gap: rem(20px);
            }
        }

        &__inputs {
            display: flex;
            flex-direction: column;
            gap: rem(20px);
            width: 100%;
        }
    }
</style>
