<script setup>
  import headerComponent from '../components/header.vue'
  import { BNavbar, BNavbarToggle, BCollapse, BNavbarNav, BNavItem } from "bootstrap-vue-next";

</script>

<template>
  <div class="main">
    <!--Examples of named slots of default slot-->
    <headerComponent>
      <template v-slot:header>Outdoor Adventures on Foot</template>
      <!-- Animated foot prints when page loads-->
      <template v-slot:animatedFootprints></template>
      <h3>A guide to my favorite hikes and backpacking trips and yummy bites to eat along the trail.</h3>
    </headerComponent>

    <!--Collapsable Bootstrap-Vue-Next Navbar leveraging NuxtLink to route between 4 different pages-->
    <BNavbar toggleable="lg">
      <BNavbarToggle target="nav-collapse" />
      <BCollapse id="nav-collapse" is-nav>
        <BNavbarNav class="ml-auto">
          <!--Use of to prop denotes use of NuxtLink. BootstrapVueNext automatically renders the NuxtLink component-->
          <BNavItem class="px-3 nav-link active" to="/home" aria-current="page">Home
          </BNavItem>
          <BNavItem class="px-3 nav-link" to="/pictures">Pictures
          </BNavItem>
          <BNavItem class="px-3 nav-link" to="/snacks">Snacks & Meals
          </BNavItem>
          <BNavItem class="px-3 nav-link" to="/about">About
          </BNavItem>
        </BNavbarNav>
      </BCollapse>
    </BNavbar>

    <!--Navigates between the 4 pages-->
     <slot />
    

    <footer>
      <i class="fa-solid fa-mountain-sun"></i>
      <p>Page built by Julianne.</p>
    </footer>

  </div>
</template>