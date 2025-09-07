<script setup>

    import { defineProps, computed } from "vue";
    import { BTooltip } from "bootstrap-vue-next";

    //props for item attributes with prop validation
    const containerItem = defineProps ({
        id: { type: Number },
        title: { type: String, required: true},
        src: { type: String, required: true },
        alt: { type: String, required: true },
        href: { type: String },
        hrefTitle: { type: String },
        temp: { type: String }, //from API
        conditions: { type: String }, //from API
        wind: { type: String } //from API - note this is a combination of two data points returned from API (speed and direction)
    });

    //If no data is returned, the API is not working and no weather data will be shown
    const apiSuccess = computed (() => {
        return containerItem.temp !== null && containerItem.conditions !=null & containerItem.wind !=null;
    });
    //UI interaction with API data - adds an icon when the conditions are stormy or smokey
    const hazardousConditions = computed(() => {
           const conditionsLowerCase = containerItem.conditions.toLowerCase();
           return conditionsLowerCase.includes('smoke') || conditionsLowerCase.includes('storm');
    });
</script>

<template>
    <!--Bind props to elements and create reusable component for the container items-->
    <div>
        <li> 
            <h3>{{ containerItem.title }}</h3>
            <div class="img-container">
                <img :src="containerItem.src" class="img-fluid img-thumbnail" :alt="containerItem.alt">
            </div>
            <a :href="containerItem.href">{{ containerItem.hrefTitle }}</a>
            <!--Only show weather data when API succeeds/brings in all weather data-->
            <section v-if="apiSuccess" class="weather">
                <div class="weather-title">
                    <p>Weather</p>
                    <!--Tooltip to note source of weather data/API data-->
                    <BTooltip>
                        <template #target>
                            <i class="fa-solid fa-circle-info"></i>
                        </template>
                    Weather data from weather.gov
                    </BTooltip>
                </div>
                <p>Current Temperature: {{ containerItem.temp }}</p> 
                <div class="weather-conditions">
                    <p>Conditions: {{ containerItem.conditions }}
                    <!--Shows warning icon only when conditions are hazardous (stormy or smokey)-->
                    <i v-if="hazardousConditions" class="fa-solid fa-triangle-exclamation"></i>
                    </p>
                </div>
                <p>Wind: {{ containerItem.wind }}</p>
            </section>
        </li>
    </div>
</template>

<style scoped>
.weather-title {
    margin: 3px 0px;
    display: flex;
    flex-wrap: wrap;
    & p {
        font-weight: 700;
    }
    & i {
        margin: 0px 10px;
    }
}

.weather {
    margin: .25rem .5rem;
    & p {
        margin: 0px;
        font-size: smaller;
    }
}

.weather-conditions {
    display: flex;
    flex-wrap: wrap;
    & i {
        margin: 0px .5rem;
        color: darkorange;
    }
}
</style>