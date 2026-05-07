import './assets/main.css';
import './style.css';
import { createApp } from 'vue';
import { createI18n } from 'vue-i18n';
import App from './App.vue';
import { MotionPlugin } from '@vueuse/motion';
import { VueQueryPlugin } from '@tanstack/vue-query';

const i18n = createI18n({
  legacy: false,
  locale: 'pt-BR',
  messages: {},
});
const app = createApp(App);

app.use(VueQueryPlugin);
app.use(MotionPlugin);
app.use(i18n);
app.mount('#app');
