// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  //import scss and Bootstrap CSS globally
  css: ['./app/assets/styles/main.scss', './node_modules/bootstrap/dist/css/bootstrap.css'],
  plugins: ['./app/plugins/bootstrap.client.js'],
  modules: ['@bootstrap-vue-next/nuxt'],
  app: {
    head: { title: 'Outdoor Adventures',
    meta: [
      { name:'description', content:'A guide to my favorite hikes and backpacking trips and yummy bites to eat along the trail.' },
      { name:'author', content:'Julianne'}
    ]
    }
  }
});