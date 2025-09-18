<script setup lang="ts">
    import FormField from '@/components/UI/FormField.vue';
    import VariantButton from '@/components/UI/VariantButton.vue';
    import ContactsFormModal from '@/components/ContactsFormModal.vue';
    import Datepicker from '@vuepic/vue-datepicker';
    import '@vuepic/vue-datepicker/dist/main.css';

    import { ref } from 'vue';

    const showModal = ref<boolean>(false);
    const checkIn = ref<Date | null>(null);
    const checkOut = ref<Date | null>(null);
    const guest = ref<number | null>(null);
    const showError = ref<boolean>(false);
    const errorMessage = ref<string>("Empty fields!");
    
    // Добавляем состояние валидации для всех полей
    const validation = ref({
        checkIn: true,
        checkOut: true,
        guest: true
    });

    function toggleModal(): void {
        // Сбрасываем предыдущее состояние валидации
        validation.value = {
            checkIn: true,
            checkOut: true, 
            guest: true
        };
        
        // Проверяем каждое поле
        if (!checkIn.value) {
            validation.value.checkIn = false;
        }
        
        if (!checkOut.value) {
            validation.value.checkOut = false;
        }
        
        if (guest.value === null) {
            validation.value.guest = false;
        }
        
        // Если хотя бы одно поле не валидно, показываем ошибку
        if (!checkIn.value || !checkOut.value || guest.value === null) {
            errorMessage.value = "All fields are required!";
            showError.value = true;
            setTimeout(() => {
                showError.value = false;
            }, 3000);
            return;
        }

        showError.value = false;
        showModal.value = !showModal.value;
    }

    function validateGuest(value: string): void {
        const guestNumber = parseInt(value);
        if (isNaN(guestNumber)) {
            guest.value = null;
            validation.value.guest = false;
            errorMessage.value = "Guest field must be a number!";
            showError.value = true;
            setTimeout(() => {
                showError.value = false;
            }, 3000);
        } else {
            guest.value = guestNumber;
            validation.value.guest = true;
        }
    }
</script>

<template>
    <div class="datepicker">
        <div class="datepicker-field" :class="{ 'error': !validation.checkIn }">
            <Datepicker
                v-model="checkIn"
                :enable-time-picker="false"
                :min-date="new Date()"
                auto-apply
                placeholder="Check-in"
                format="dd.MM.yyyy"
                input-class-name="datepicker-field__input"
                required
            />
        </div>
        <div class="datepicker-field" :class="{ 'error': !validation.checkOut }">
            <Datepicker
                v-model="checkOut"
                :enable-time-picker="false"
                :min-date="checkIn || new Date()"
                auto-apply
                placeholder="Check-out"
                format="dd.MM.yyyy"
                input-class-name="datepicker-field__input"
                required
            />
        </div>
        <form-field
            title="Guest"
            type="number"
            variant="input"
            placeholder="Number of guests"
            :value="guest !== null ? guest.toString() : ''"
            @update:model-value="validateGuest"
            :required="true"
            :class="{ 'form-field--error': !validation.guest }"
        ></form-field>
        <variant-button variant="primary" maxWidth="168px" @click="toggleModal"
            >Search</variant-button
        >
        <contacts-form-modal
            v-if="showModal"
            @closeModal="toggleModal"
            :check-in="checkIn || null"
            :check-out="checkOut || null"
            :guest="guest !== null ? guest.toString() : ''"
        ></contacts-form-modal>
    </div>
    <div v-if="showError" class="error-message">
        {{ errorMessage }}
    </div>
</template>

<style lang="scss" scoped>
    @import '../assets/styles/index.scss';

    .datepicker {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: rem(10px);
        position: relative;

        @include media-md {
            flex-direction: column;
            gap: rem(15px);

            .datepicker-field,
            .input-container {
                width: 100%;
                flex: none;
            }
        }

        .datepicker-field,
        .input-container {
            flex: 1;
            min-width: 0;
        }
        
        .datepicker-field.error {
            :deep(.dp__input) {
                border: 2px solid #f34c3f !important;
            }
        }

        :deep(.input-container),
        :deep(.dp__main) {
            width: 100%;
        }
    }

    .error-message {
        position: absolute;
        bottom: 40px;
        right: 40px;
        padding: rem(10px);
        background-color: #fff;
        border-radius: 24px;
        border: 1px solid #f34c3f;
        @include adaptive-font(18, 14);
        font-weight: 500;
        white-space: nowrap;
        max-width: 400px;
        width: 100%;
        text-align: center;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);

        @include media-sm {
            bottom: 10px;
            right: 50%;
            transform: translateX(50%);
            width: 90%;
        }
    }

    // Стили для входной строки datepicker
    :deep(.dp__input_icon) {
        display: none;
    }

    :deep(.dp__main) {
        width: 100%;
    }

    :deep(.dp__input) {
        width: 100%;
        max-width: 100%;
        height: 64px;
        border: 1px solid #ddd;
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
            border: 2px solid #f34c3f;
        }

        &::placeholder {
            color: #c2c6cc;
            @include adaptive-font(24, 16);
            font-weight: 400;
        }
    }
    
    // Отдельный селектор для ошибочного поля датапикера
    :deep(.datepicker-field__input--error) {
        border: 2px solid #f34c3f !important;
    }
    
    // Добавляем стиль для ошибки в form-field
    :deep(.form-field--error) {
        .input-container__input {
            border: 2px solid #f34c3f !important;
        }
    }

    // Стили календаря
    :deep(.dp__action_buttons) {
        display: none;
    }

    // Стилизация компонента календаря
    :deep(.dp__instance_calendar) {
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }

    :deep(.dp__menu) {
        border-radius: 8px;
        padding: rem(10px);
        border: none;
    }

    // Заголовок месяца и навигация
    :deep(.dp__month_year_row) {
        margin-bottom: rem(10px);
        padding: rem(5px) 0;
    }

    :deep(.dp__month_year_select) {
        font-weight: 600;
        @include adaptive-font(16, 14);
    }

    :deep(.dp__month_year_wrap) {
        color: #000;
    }

    :deep(.dp__arrow_btn) {
        border-radius: 50%;
        &:hover {
            background-color: rgba(243, 76, 63, 0.1);
        }
    }

    // Дни недели
    :deep(.dp__week_header) {
        color: #666;
        font-weight: 500;
        margin-bottom: rem(5px);
    }

    // Ячейки календаря
    :deep(.dp__cell_inner) {
        border-radius: 50%;
        height: rem(36px);
        width: rem(36px);
        font-weight: 500;
        transition: all 0.2s ease;

        &:hover {
            background-color: rgba(243, 76, 63, 0.1);
            color: #f34c3f;
        }
    }

    // Сегодняшняя дата
    :deep(.dp__today) {
        border: 1px solid #f34c3f;
    }

    // Выбранные даты
    :deep(.dp__active_date) {
        background-color: #f34c3f !important;
        color: white !important;
    }

    :deep(.dp__cell_offset) {
        color: #ccc;
    }

    // Диапазон дат
    :deep(.dp__range_start),
    :deep(.dp__range_end) {
        background-color: #f34c3f !important;
        color: white !important;
    }

    :deep(.dp__range_between) {
        background-color: rgba(243, 76, 63, 0.1) !important;
        color: #f34c3f !important;
    }

    // Кнопки переключения месяцев
    :deep(.dp__overlay_action) {
        color: #f34c3f;
        font-weight: 500;
    }

    // Анимации
    :deep(.dp__overlay_cell_active) {
        background-color: #f34c3f !important;
        color: white !important;
    }

    // Стилизация при наведении на диапазон
    :deep(.dp__range_hover) {
        background-color: rgba(243, 76, 63, 0.05) !important;
    }
</style>
