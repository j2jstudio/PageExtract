/**
 * 阅读页入口：挂载独立阅读应用。
 */
import { createApp } from 'vue';
import ReaderApp from './ReaderApp.vue';
import './reader.css';

createApp(ReaderApp).mount('#app');
