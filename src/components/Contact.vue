<template>
  <section id="contact" class="mt-[60px] md:mt-[80px] lg:mt-[100px] max-w-[1240px] w-full mx-auto px-4 flex flex-col items-center justify-center gap-[40px] md:gap-[45px] lg:gap-[50px]">
    <div class="flex flex-col items-center justify-center gap-4 md:gap-5">
      <h2 class="text-[28px] md:text-[36px] lg:text-[40px] font-[800] text-[#ff7f00]">Contact Us</h2>
      <p class="text-white text-[28px] md:text-[34px] lg:text-[40px] font-[600] text-center">Write a message</p>
    </div>

      <form class="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          <input type="text" id="name"
            class="w-full px-3 py-2 border border-white focus:border-[#ff7f00] rounded-md focus:outline-none focus:ring-1 focus:ring-[#ff7f00] placeholder-white"
            placeholder="Full name">

          <input type="email" id="email"
            class="w-full px-3 py-2 border border-white focus:border-[#ff7f00] rounded-md focus:outline-none focus:ring-1 focus:ring-[#ff7f00] placeholder-white"
            placeholder="Email address">


            <input type="number" id="phone"
            class="w-full px-3 py-2 border border-white focus:border-[#ff7f00] rounded-md focus:outline-none focus:ring-1 focus:ring-[#ff7f00] placeholder-white"
            placeholder="Phone number">

          <input type="text" id="subject"
            class="w-full px-3 py-2 border border-white focus:border-[#ff7f00] rounded-md focus:outline-none focus:ring-1 focus:ring-[#ff7f00] placeholder-white"
            placeholder="Subject">

          <textarea id="message" rows="5"
            class="col-span-1 md:col-span-2 w-full px-3 py-2 border border-white focus:border-[#ff7f00] rounded-md focus:outline-none focus:ring-1 focus:ring-[#ff7f00] placeholder-white"
            placeholder="Write a message"></textarea>

        <button type="submit"
          class="col-span-1 md:col-span-2 w-full md:w-[50%] mx-auto bg-lavender-blue-500 text-white py-2 px-4 rounded-md hover:bg-lavender-blue-600 transition-colors font-semibold">
          Send A Message
        </button>
      </form>
  </section>
</template>

<script setup lang="ts">
// Component logic can be added here if needed
</script>
