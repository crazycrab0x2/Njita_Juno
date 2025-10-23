<script setup lang="ts">
const smoothScrollTo = (targetId: string) => {
  const element = document.querySelector(targetId)
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}
</script>

<template>
  <div id="home" class="mt-[80px] md:mt-[100px] max-w-[1240px] px-4 mx-auto flex flex-col lg:flex-row gap-8 xl:gap-30 items-center justify-between">
    <div class="flex flex-col gap-6 lg:gap-10 text-center lg:text-left">
      <div>
        <p class="text-[#ff7f00] text-[24px] md:text-[30px] lg:text-[36px] font-bold font-inter">
          New Jersey Innovation and Technology Alliance:
        </p>
        <p class="leading-[36px] md:leading-[46px] lg:leading-[50px] text-[28px] md:text-[35px] lg:text-[39px] font-[800] text-white font-roboto">
          Driving the Future of Innovation and Technology in New Jersey
        </p>
      </div>
      <a href="#mission-and-vision" @click="(e) => { e.preventDefault(); smoothScrollTo('#mission-and-vision'); }" class="hover:cursor-pointer min-w-[250px] md:min-w-[285px] w-fit h-12 md:h-15 flex items-center justify-center text-white text-[18px] md:text-[20px] font-[800] rounded-[20px] gradient-button-border font-opensans mx-auto lg:mx-0">
        EXPLORE
      </a>
    </div>
    <div class="banner-image w-full lg:w-auto h-[300px] md:h-[400px] lg:h-[678px] max-h-[678px]"></div>
  </div>
</template>
<style scoped>
.banner-image {
  flex: 1;
  aspect-ratio: 546/678;
  background: url(/hero-banner.png);
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  border-radius: 20px;
}
  .gradient-button-border {
  border: 0px solid transparent;
  border-color: linear-gradient(45deg, #141EAC, #ff7f00) border-box;
  position: relative;
}

.gradient-button-border::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: inherit;
  padding: 3px;
  background: linear-gradient(20deg, #141EAC, #ff7f00);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: xor;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  pointer-events: none;
}
</style>