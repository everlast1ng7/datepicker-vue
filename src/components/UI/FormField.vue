<script setup lang="ts">
    import { ref, watch } from 'vue';

    interface IProps {
        title: string;
        required?: boolean;
        type: string;
        placeholder?: string;
        variant: string;
        modelValue?: string;
    }

    const props = withDefaults(defineProps<IProps>(), {
        required: false,
        placeholder: '',
        type: 'text',
        modelValue: ''
    });

    const emit = defineEmits(['update:modelValue', 'validate']);

    const inputValue = ref<string>(props.modelValue);
    const touched = ref<boolean>(false);
    const error = ref<string>('');

    const validateInput = (): boolean => {
        touched.value = true;
        error.value = '';

        if (props.required && !inputValue.value) {
            error.value = 'This field is required';
            return false;
        }

        if (props.type === 'email' && inputValue.value) {
            const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(inputValue.value)) {
                error.value = 'Please enter a valid email address';
                return false;
            }
        }

        return true;
    };

    defineExpose<{
        validate: () => boolean;
    }>({
        validate: validateInput
    });

    const handleInput = (event: Event): void => {
        const target = event.target as HTMLInputElement | HTMLTextAreaElement;
        inputValue.value = target.value;
        emit('update:modelValue', target.value);

        if (touched.value) {
            validateInput();
        }

        emit('validate', !error.value);
    };

    const onBlur = (): void => {
        validateInput();
    };

    watch(
        (): string | undefined => props.modelValue,
        (newValue: string | undefined): void => {
            inputValue.value = newValue || '';
            if (newValue === '') {
                touched.value = false;
                error.value = '';
            }
        }
    );
</script>

<template>
    <div class="input-container">
        <input
            v-if="props.variant === 'input'"
            class="input-container__input"
            :class="{ 'input-container__input--error': error && touched }"
            :type="props.type"
            :placeholder="props.placeholder"
            :value="inputValue"
            @input="handleInput"
            @blur="onBlur"
        />
        <textarea
            v-if="props.variant === 'textarea'"
            class="input-container__textarea"
            :placeholder="props.placeholder"
            :value="inputValue"
            @input="handleInput"
            @blur="onBlur"
        ></textarea>
        <div v-if="error && touched" class="input-container__error">{{ error }}</div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .input-container {
        width: 100%;

        &__input {
            width: 100%;
            height: 64px;
            border: 1px solid #DDD;
            background-color: #fff;
            padding: rem(20px);
            color: #000;
            @include adaptive-font(24, 16);
            outline: none;
            font-weight: 600;
            border-radius: 4px;

            @include media-md {
                height: 52px;
            }

            &:active,
            &:focus {
                border: 2px solid #F34C3F;
            }

            &--error {
                border: 2px solid #bb2c2c;
            }

            &::placeholder {
                color: #C2C6CC;
                @include adaptive-font(24, 16);
                font-weight: 400;
            }
        }

        &__textarea {
            height: 104px;
            resize: none;
            overflow: auto;
            width: 100%;
            border-radius: 4px;
            border: 1px solid #DDD;
            background-color: #fff;
            padding: rem(20px);
            color: #000;
            @include adaptive-font(24, 16);
            outline: none;

            &:active,
            &:focus {
                border: 2px solid #F34C3F;
            }

            &::placeholder {
                color: #C2C6CC;
                @include adaptive-font(24, 16);
                font-weight: 400;
            }
        }

        &__error {
            color: #bb2c2c;
            @include adaptive-font(16, 12);
            font-weight: 500;
            position: absolute;
        }
    }
</style>
