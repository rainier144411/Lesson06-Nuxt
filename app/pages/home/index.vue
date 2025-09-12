<script setup>
import { ref, onMounted } from "vue";
import { useHead } from '#imports'; 

//import component
import gridContainer from "../../components/gridContainer.vue";

//updates the head tag description for SEO
useHead({
    meta: [
        { name:'description', content:'List of authors favorite hiking and backpacking trips with weather information and links to their details.' }
    ]
});

//objects with container item elements
const hikeItems = ref([
    { id: 1, title: "Latourell Falls", src: "latourell-falls.jpeg", alt: "Image of waterfall surrounded by tall mossy green rock formations.", href: "https://www.oregonhikers.org/field_guide/Latourell_Falls_Loop_Hike", hrefTitle: "Latourell Falls Loop Hike", latitude: 45.5388, longitude: -122.2175, temp: null, wind: null, conditions: null },
    { id: 2, title: "Salmon River", src: "salmon-river.jpeg", alt: "Image of river and evergreen trees and nearby road as the clouds clear and blue skies appear.", href: "https://www.oregonhikers.org/field_guide/Old_Salmon_River_Hike", hrefTitle: "Old Salmon River Hike", latitude: 45.3085, longitude: -121.9431, temp: null, wind: null, conditions: null },
    { id: 3, title: "Powell Butte", src: "powell-butte.jpeg", alt: "Image of field with forests and Mt.Hood in the distance.", href: "https://www.oregonhikers.org/field_guide/Powell_Butte_Summit_Loop_Hike", hrefTitle: "Powell Butte Summit Loop Hike", latitude: 45.4910, longitude: -122.4972, temp: null, wind: null, conditions: null }
])
const backpackingItems = ref([ 
    { id: 4, title: "Mount Jefferson (2 Nights)", src: "mount-jefferson.jpg", alt: "Image of rock formation and alpine lake with Mt.Jefferson behind them.", href: "https://www.alltrails.com/trail/us/oregon/pamelia-lake-hunts-creek-and-hunts-cove-trail-loop-to-hanks-lake", hrefTitle: "Pamelia Lake, Hunt's Creek and Hunt's Cove Trail Loop to Hank's Lake", latitude: 44.6595, longitude: -121.8911, temp: null, wind: null, conditions: null },
    { id: 5, title: "Lewis River (1 Night)", src: "lewis-river.jpg", alt: "Image of dirt trail surrounded by moss and evergreens with a small waterfall in the background.", href: "https://www.wta.org/go-hiking/hikes/lewis-river-falls", hrefTitle: "Lewis River Trail", latitude: 46.1566, longitude: -121.8784, temp: null, wind: null, conditions: null }
])

//Gets data from APIs and adding the returned data to the hikeItems and backpackingItems objects above
const fetchHikesData = async () => {
    for (let i=0; i<hikeItems.value.length;i++) {
        const apiData = ref([]);
        const weatherData = ref();
        const temp = ref();
        const windSpeed = ref();
        const windDirection = ref();
        const conditions = ref();
        try{
            const lat = Number(hikeItems.value[i].latitude);
            const long = Number(hikeItems.value[i].longitude); 
            //https://www.weather.gov/documentation/services-web-api
            const url = `https://api.weather.gov/points/${lat},${long}`;
            //console.log(url);
            const response = await fetch(url);
            apiData.value = await response.json();
            //2nd API needed to return the forecast data
            const response2 = await fetch(apiData.value.properties.forecast);
            weatherData.value = await response2.json();
            //Four data points are returned from API
            temp.value = weatherData.value.properties.periods[0].temperature +'°F';
            windSpeed.value = weatherData.value.properties.periods[0].windSpeed;
            windDirection.value = weatherData.value.properties.periods[0].windDirection;
            conditions.value = weatherData.value.properties.periods[0].shortForecast;
            //Adds API data to the existing objects
            hikeItems.value[i].temp = temp.value;
            hikeItems.value[i].wind = windSpeed.value + ' ' + windDirection.value;
            hikeItems.value[i].conditions = conditions.value;
        } catch (error) {
                console.error(error);
        }
    }
};

const fetchBackpackingData = async () => {
    for (let i=0; i<backpackingItems.value.length;i++) {
        const apiData = ref([]);
        const weatherData = ref();
        const temp = ref();
        const windSpeed = ref();
        const windDirection = ref();
        const conditions = ref();
        try{
            const lat = Number(backpackingItems.value[i].latitude);
            const long = Number(backpackingItems.value[i].longitude);  
            //https://www.weather.gov/documentation/services-web-api
            const url = `https://api.weather.gov/points/${lat},${long}`;
            //console.log(url);
            const response = await fetch(url);
            apiData.value = await response.json();
            const response2 = await fetch(apiData.value.properties.forecast);
            weatherData.value = await response2.json();
            //Four data points are returned from API
            temp.value = weatherData.value.properties.periods[0].temperature +'°F';
            windSpeed.value = weatherData.value.properties.periods[0].windSpeed;
            windDirection.value = weatherData.value.properties.periods[0].windDirection;
            conditions.value = weatherData.value.properties.periods[0].shortForecast;
             //Adds API data to the existing objects
            backpackingItems.value[i].temp = temp.value;
            backpackingItems.value[i].wind = windSpeed.value + ' ' + windDirection.value;
            backpackingItems.value[i].conditions = conditions.value;
        } catch (error) {
                console.error(error);
        }
    }
};
onMounted(fetchHikesData);
onMounted(fetchBackpackingData);
</script>

<template>
    <div class="main">
        <article>
            <h2>Hikes</h2>
            <!--Bootstrap grid-->
            <div class="row">
                <ul class="list-container">
                    <!--Bring in grid container and assign attributes to hikeItems values-->
                    <gridContainer v-for="item in hikeItems" :key="item.id" :title="item.title" :src="`/images/` + item.src" :alt="item.alt" :href="item.href" :hrefTitle="item.hrefTitle" class="col-lg-3 col-md-4 m-4" :temp="item.temp" :wind="item.wind" :conditions="item.conditions">
                    </gridContainer>
                </ul>
            </div>
        </article>

        <article>
            <h2>Backpacking Trips</h2>
            <!--Bootstrap grid-->
            <div class="row">
                <ul class="list-container">
                    <!--Bring in grid container and assign attributes to backpackingItems values-->
                    <gridContainer v-for="item in backpackingItems" :key="item.id" :title="item.title" :src="`/images/` + item.src" :alt="item.alt" :href="item.href" :hrefTitle="item.hrefTitle" class="col-lg-3 col-md-4 m-4" :temp="item.temp" :wind="item.wind" :conditions="item.conditions">
                    </gridContainer>
                </ul>
            </div>
        </article>
    </div>
</template>

