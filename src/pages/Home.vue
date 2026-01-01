<template>
    <div class="home">
        <div class="hero">
            <div class="intoHero">
                <h1>Welcome to our Coffee Shop</h1>
                <p>We're the best ever you can see</p>
                <RouterLink class="hero-btn" to="/about">Let's learn about us</RouterLink>
            </div>
        </div>
        <div class="preStory">
            <div>
                <h1>About Our Coffee Shop</h1>
                <p>We believe that great coffee is more than just a drink — it’s an experience. <br>
                At Coffee Shop, we carefully select high-quality beans and brew every cup with passion and attention to detail. <br>
                From the first aroma to the last sip, our goal is to create a warm and <br> welcoming place where people can relax, connect, and enjoy truly good coffee. <br><br>
                </p>
                <RouterLink to="/about" class="preStoryRouter">Learn More</RouterLink>                
            </div>
            <div class="imgHome">
                <img src="/images/pexels-nurseryart-373639.jpg" alt="coffee">
                <img src="/images/pexels-viktoria-alipatova-1083711-2074130.jpg" alt="coffee">
            </div>
        </div>
        <div class="preMenu">
            <h1>Popular Coffees</h1>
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
        <RouterLink class="view-menu" to="/menu">View Full Menu</RouterLink>
        </div>
        <section class="features">
            <h2>Why Choose Us?</h2>
            <div class="features-grid">
            <div class="features-grid">
            <article class="feature-card">
            <h3>Premium Beans</h3>
            <p>We select high-quality coffee beans to bring rich flavor and aroma to every cup.</p>
            </article>

            <article class="feature-card">
            <h3>Fresh Brewing</h3>
            <p>Each coffee is freshly brewed by our baristas with attention to every detail.</p>
            </article>

            <article class="feature-card">
            <h3>Cozy Atmosphere</h3>
            <p>A warm and welcoming place where you can relax and enjoy your time.</p>
            </article>
            </div>
            </div>
        </section>
        <section class="cta">
            <h2>Ready for Your Next Coffee?</h2>
            <p>Discover our full menu and enjoy the taste of premium coffee.</p>
            <RouterLink class="cta-btn" to="/menu">View Menu</RouterLink>
        </section>
        <section class="home-contact">
            <h2>Visit Us</h2>
            <p class="hours">Open daily from 8:00 to 22:00</p>
            <p class="address">📍 Main Street, City</p>
            <RouterLink class="contact-btn" to="/contact">Get in Touch</RouterLink>
        </section>
    </div>
</template>
<script setup>
    import {onMounted} from 'vue'
    const coffees = [
        {
            name: 'Glace',
            image: 'indir (4).jpeg',
            ingredients: '1 cup of a strong brewed dark roast coffee, cooled \n1-2 teaspoons sugar <br>Ice cubes \n1/2 oz chocolate syrup \n1/4 cup heavy cream',
            price: 7.50
        },
        {
            name: 'Latte',
            image: 'aerial-view-latte-art.jpg',
            ingredients: 'a shot of espresso, steamed milk and foam',
            price: 6
        },
        {
            name: "Espresso",
            image: 'indir (2).jpeg',
            ingredients: '1/2 cup ground coffee \n 1-1/2 cups cold water \n Lemon twists, optional',
            price: 6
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