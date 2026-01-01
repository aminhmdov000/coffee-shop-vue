<template>
<div class="contact-page">
        <h1>Contact Us</h1>
        <p class="contact-intro">
            Have a question or want to get in touch? We'd love to hear from you.
        </p>
    <div class="contact-content">
        <div class="contact-info">
            <p>📍 Main Street, City</p>
            <p>📞 +1 234 567 890</p>
            <p>✉️ info@coffeeshop.com</p>
            <p>🕒 Open daily: 08:00 – 22:00</p>
        </div>
    </div>
    <form @submit.prevent="sendMsg" class="contact-form">
        <small v-if="errors.name">{{ errors.name }}</small>
        <input type="text" placeholder="Your name" v-model="form.name">
        <small v-if="errors.mail">{{ errors.mail }}</small>
        <input type="text" placeholder="Your e-mail" v-model="form.mail">
        <small v-if="errors.message">{{ errors.message }}</small>
        <textarea placeholder="Your message" v-model="form.message"></textarea>
        <button type="submit">Send Message</button>
    </form>
</div>
</template>
<script setup>
    import {reactive} from 'vue'
    const form = reactive({
        name:'',
        mail:'',
        message:''
    })
    const errors = reactive({
        name:'',
        mail:'',
        message:''
    })
    const sendMsg =() =>{
        errors.name=''
        errors.mail=''
        errors.message=''

        let isValid = true

        if(form.name.trim().length < 3){
            errors.name = 'Name must be at least 3 characters!'
            isValid = false
        }
        const emailregex =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if(!emailregex.test(form.mail)){
            errors.mail = 'Please enter a valid e-mail!'
            isValid = false
        }
        if(form.message.trim()===''){
            errors.message="Message can't be empty!"
            isValid=false
        }
        if(isValid){
            alert('Message sent successfully!')
        }
        form.name=''
        form.mail=''
        form.message=''
    }
    
</script>