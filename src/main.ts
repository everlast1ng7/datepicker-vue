import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@/assets/styles/index.scss'

const app = createApp(App)

app.use(router)

router.beforeEach((to, from, next) => {
    document.body.style.overflow = 'auto';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.style.paddingRight = '';
    document.body.classList.remove('body-noscroll');
    
    next();
});

app.mount('#app')
