import { createRouter, createWebHistory } from 'vue-router';
import { Paths } from './routes';
import type { Component } from 'vue';

interface IRoute {
    path: string;
    component: Component;
    name: string;
}

const routes: IRoute[] = [
    {
        path: Paths.root,
        component: () => import('@/views/MainPage.vue'),
        name: 'mainPage'
    },
    {
        path: Paths.aboutPage,
        component: () => import('@/views/AboutPage.vue'),
        name: 'aboutPage'
    },
    {
        path: Paths.privacyPolicyPage,
        component: () => import('@/views/PrivacyPolicyPage.vue'),
        name: 'privacyPolicyPage'
    },
    {
        path: Paths.termsAndConditionsPage,
        component: () => import('@/views/TermsAndConditionsPage.vue'),
        name: 'termsAndConditionsPage'
    },
    {
        path: Paths.disclaimerPage,
        component: () => import('@/views/DisclaimerPage.vue'),
        name: 'disclaimerPage'
    },
    {
        path: Paths.businessHotelsPage,
        component: () => import('@/views/BusinessHotelsPage.vue'),
        name: 'businessHotelsPage'
    },
    {
        path: Paths.affordableHotelsPage,
        component: () => import('@/views/AffordableHotelsPage.vue'),
        name: 'affordableHotelsPage'
    },
    {
        path: Paths.casinoHotelsPage,
        component: () => import('@/views/CasinoHotelsPage.vue'),
        name: 'casinoHotelsPage'
    },
    {
        path: Paths.featuredHotelsPage,
        component: () => import('@/views/FeaturedHotelsPage.vue'),
        name: 'featuredHotelsPage'
    }
];

const router = createRouter({
    routes,
    history: createWebHistory(import.meta.env.VITE_BASE_URL),
    scrollBehavior() {
        return { top: 0 };
    }
});

router.afterEach(() => {
    // Немедленно восстанавливаем скролл
    document.body.style.overflow = 'auto';
    
    // Дополнительно восстанавливаем с небольшой задержкой для гарантии
    setTimeout(() => {
        document.body.style.overflow = 'auto';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
    }, 100);
});

export default router;
