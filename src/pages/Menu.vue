<template>
    <div class="menu">
        <div class="menu1">
            <div class="container" v-for="(coffee, index) in coffees" :key="index">
                <img :src="`/images/${coffee.image}`" :alt="coffee.name" width="250px" height="220px" class="img">
                <div class="coffee">
                    <h2>{{ coffee.name }}</h2>
                    <p class="ingredients">Ingredients: <br> {{ coffee.ingredients }}</p>
                    <p>Price: ${{ coffee.price }}</p>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
    import {onMounted} from 'vue'
    const coffees = [
        {
            name: 'Americano',
            image: 'cup-coffee-table-grey-background.jpg',
            ingredients: '2 shots espresso, 1/4 hot water',
            price: 5
        }, 
        {
            name: 'Latte',
            image: 'aerial-view-latte-art.jpg',
            ingredients: 'a shot of espresso, steamed milk and foam',
            price: 6
        }, 
          {
            name: 'Coffee Breve',
            image: 'indir.jpeg',
            ingredients: '1 shot of espresso + 3 oz. of steamed half-and-half + 1 cm of foam',
            price: 6
        }, 
          {
            name: 'Cafe Au Lait',
            image: 'indir (1).jpeg',
            ingredients: 'Parts Freshly Brewed Coffee Part Milk of Your Choice',
            price: 6.50
        }, 
          {
            name: 'Vienna Coffee',
            image: 'images.jpeg',
            ingredients: '1 cup strong brewed coffee\n 2-3 tbsp heavy cream\n whipped 1 tsp sugar or sweetener \n 1/2 tsp vanilla extract \n Shaved chocolate or cocoa powder',
            price: 7
        }, 
          {
            name: 'Irish Coffee',
            image: 'images (1).jpeg',
            ingredients: '50 ml Irish Whiskey\n120 ml Hot coffee\n50 ml Fresh cream \n1 teaspoon Sugar',
            price: 8
        }, 
          {
            name: 'Cappuccino',
            image: 'top-view-cup-cappuccino-with-cookies-book-table.jpg',
            ingredients: ' one third espresso \n one third steamed milk \n and one third foam',
            price: 6
        }, 
          {
            name: "Espresso",
            image: 'indir (2).jpeg',
            ingredients: '1/2 cup ground coffee \n 1-1/2 cups cold water \n Lemon twists, optional',
            price: 6
        }, 
          {
            name: 'Flat White Coffee',
            image: 'indir (3).jpeg',
            ingredients: 'a double shot of espresso\nmicrofoam',
            price: 7.50
        }, 
          {
            name: 'Glace',
            image: 'indir (4).jpeg',
            ingredients: '1 cup of a strong brewed dark roast coffee, cooled \n1-2 teaspoons sugar <br>Ice cubes \n1/2 oz chocolate syrup \n1/4 cup heavy cream',
            price: 7.50
        }, 
          {
            name: 'Corretto',
            image: 'indir (5).jpeg',
            ingredients: 'a shot of espresso with a small amount of liquor\nsometimes sambuca or brandy',
            price: 7
        }, 
          {
            name: 'Lungo',
            image: 'lungo-kahve-nedir-nasil-yapilir-c97a38a8-fa32-45fa-8dbb-3d7d788fd76e.jpeg',
            ingredients: '7-10 grams of freshly roasted coffee beans \nHot water \nEspresso machine \nBurr grinder',
            price: 6
        }, 
          {
            name: 'Macchiato',
            image: 'indir (6).jpeg',
            ingredients: 'Shot Espresso \n3/4 Cup Milk',
            price: 7
        }, 
          {
            name: 'Iced Coffee',
            image: 'indir (7).jpeg',
            ingredients: '1 cup ice cubes \n 1 cup cold brew coffee \n 2 tablespoons salted caramel syrup \n 1/3 cup whole milk',
            price: 7
        }, 
          {
            name: 'Mocha',
            image: 'indir (8).jpeg',
            ingredients: 'Shot Espresso \nCup Milk of Your Choice \nTbsps Chocolate Sauce \nWhipped Cream \nChocolate shavings',
            price: 6.50
        }, 
    ]

    onMounted(() =>{
        const cards = document.querySelectorAll('.container')
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if(entry.isIntersecting){
                        entry.target.classList.add('show')
                    }
                    // else{
                    //     entry.target.classList.remove('show')
                    // }
                })
            },
            {
                threshold: 0.15
            }
        )
        cards.forEach(card => observer.observe(card))
    })
</script>
