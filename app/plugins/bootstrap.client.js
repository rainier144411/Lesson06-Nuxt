//plugin file needed to import Bootstrap JS on the client side
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-vue-next';
import { Tooltip } from 'bootstrap';

export default defineNuxtPlugin((nuxtApp) => {
  // Function to enable tooltips
  const enableTooltips = () => {
    const tooltipTriggerList = [].slice.call(
      document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    tooltipTriggerList.forEach((tooltipTriggerEl) => {
      new Tooltip(tooltipTriggerEl);
    });
  };

  // Enable tooltips on initial page load
  nuxtApp.hook('page:finish', () => {
    enableTooltips();
  });
});

