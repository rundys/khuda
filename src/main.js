import { createApp } from 'vue';
import App from './App.vue';
import './style.css';
import 'primeicons/primeicons.css';

// Import PrimeVue Core and Theme Preset
import PrimeVue from 'primevue/config';
import Aura from '@primevue/themes/aura';

// Import required PrimeVue Components
import Button from 'primevue/button';
import Card from 'primevue/card';
import Carousel from 'primevue/carousel';
import Galleria from 'primevue/galleria';
import Avatar from 'primevue/avatar';

const app = createApp(App);

// Configure PrimeVue with Aura Preset
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            prefix: 'p',
            darkModeSelector: 'html', // Aura supports dark mode by default if class is active or based on html
            cssLayer: false
        }
    }
});

// Register components with the requested "p-" prefix
app.component('p-button', Button);
app.component('p-card', Card);
app.component('p-carousel', Carousel);
app.component('p-galleria', Galleria);
app.component('p-avatar', Avatar);

app.mount('#app');
