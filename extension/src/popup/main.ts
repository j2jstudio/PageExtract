/**
 * 弹窗入口：挂载 Vue 应用。
 */
import { createApp } from 'vue';
import PopupApp from './PopupApp.vue';
import './styles.css';

createApp(PopupApp).mount('#app');
