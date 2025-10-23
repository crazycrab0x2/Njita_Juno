<template>
    <div id="build-on-chain"
        class="mt-[60px] md:mt-[80px] lg:mt-[100px] mx-auto max-w-[1240px] px-4 flex flex-col items-center justify-center gap-[30px] md:gap-[35px] lg:gap-[40px]">
        <div class="flex flex-col items-center justify-center gap-[15px] md:gap-[18px] lg:gap-[20px]">
            <h2 class="text-center text-[28px] md:text-[36px] lg:text-[40px] font-[800] text-[#ff7f00]">Build On Chain</h2>
            <img src="/icp-RbwCahVD.png" alt="Build On Chain" class="h-[20px] md:h-[24px] lg:h-[27px] object-cover" />
        </div>
        <div class="flex flex-col items-center justify-center gap-[15px] md:gap-[18px] lg:gap-[20px]">
            <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[500] text-white text-center">We are proud that our organization has joined the pioneers of
                the Blockchain website buildout movement. By leveraging the Internet Computer Protocol (ICP), we've
                created a website that lives entirely on the blockchain, capitalizing on the framework's enhanced
                reliability, transparency, integrity, and security features.</p>
            <p class="my-3 md:my-4 text-[20px] md:text-[22px] lg:text-[24px] font-[700] text-white text-center">What does this mean for you?</p>
            <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[500] text-white text-center">Our ICP-powered website offers several advantages:</p>
            <div class="my-[8px] md:my-[10px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
                <div v-for="advantage in AdvantagesData"
                    class="card-border flex h-full w-full flex-col items-center justify-start gap-4 md:gap-5 rounded-[40px] md:rounded-[50px] lg:rounded-[60px] px-[20px] md:px-[25px] lg:px-[30px] py-[40px] md:py-[50px] lg:py-[64px]">
                    <div class="flex flex-col items-center justify-center gap-4 md:gap-5">
                        <div
                            class="gradient-border circle-background flex items-center justify-center rounded-full p-2 md:p-3">
                            <div class="gradient-border flex items-center justify-center rounded-full p-2 md:p-3">
                                <div class="gradient-border flex items-center justify-center rounded-full p-2 md:p-3">
                                    <div class="flex h-[36px] w-[36px] md:h-[40px] md:w-[40px] lg:h-[44px] lg:w-[44px] items-center justify-center rounded-full">
                                        <img :src="advantage.icon" :alt="advantage.title" class="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p class="orange-underline mb-[10px] md:mb-[12px] lg:mb-[14px] px-6 md:px-8 lg:px-10 pb-3 md:pb-4 lg:pb-5 text-[22px] md:text-[26px] lg:text-[30px] font-[900] text-white text-center font-roboto">
                            {{ advantage.title }}
                        </p>
                    </div>
                    <p class="text-[16px] md:text-[17px] lg:text-[18px] leading-relaxed text-white text-justify">
                        {{ advantage.content }}
                    </p>
                </div>
            </div>
            <p class="my-3 md:my-4 text-[20px] md:text-[22px] lg:text-[24px] font-[700] text-white font-inter text-center">Why we chose the Internet Computer Protocol</p>
            <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white text-center">We believe that the future of the internet lies in decentralized technologies. By adopting the Internet Computer Protocol, we're positioning ourselves at the forefront of this digital revolution. Our on-chain website serves as a testament to our commitment to push the boundaries of what's possible in the digital world.</p>
            <p class="my-3 md:my-4 text-[20px] md:text-[22px] lg:text-[24px] font-[700] text-white text-center">Join us in shaping the future</p>
            <div class="flex flex-col items-center justify-center">
                <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white text-center">As you explore our website, you're not just visiting a static page - you're interacting with a piece of the blockchain. We invite you to join us on this exciting journey as we embrace the next generation of web technology.</p>
                <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white text-center">Thank you for being a part of this groundbreaking experience!</p>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">

const AdvantagesData = [
    {
        icon: "/reliability.svg",
        title: "Enhanced Reliability",
        content: "Our site is hosted across a decentralized network, reducing the risk of downtime."
    },
    {
        icon: "/transparency.svg",
        title: "Increased Transparency",
        content: "All website data and transactions are recorded on the blockchain, ensuring full transparency."
    },
    {
        icon: "/integrity.svg",
        title: "Improved Integrity",
        content: "The immutable nature of blockchain technology protects our content from unauthorized alterations."
    },
    {
        icon: "/security.svg",
        title: "Bolstered Security",
        content: "Decentralized hosting and cryptographic protocols provide robust protection against cyber threats."
    }
]

</script>

<style scoped>
.orange-underline {
  position: relative;
}   

.orange-underline::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 2px;
  background: linear-gradient(to right,
      transparent 0%,
      #ff7f00 20%,
      #ff7f00 50%,
      #ff7f00 80%,
      transparent 100%);
  border-radius: 1px;
}
.card-border {
  position: relative;
  border: 5px solid #141eac33;
  background: linear-gradient(to bottom,
      rgba(0, 0, 0, 0.5) 0%,
      rgba(0, 0, 0, 0.1) 56%);
}

.card-border::after {
  content: "";
  position: absolute;
  top: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 5px;
  background: linear-gradient(to right,
      transparent 0%,
      #ff7f0088 30%,
      #ff7f0088 50%,
      #ff7f0088 70%,
      transparent 100%);
  border-radius: 1px;
}

.gradient-border {
  border: 0px solid transparent;
  /* border-color: linear-gradient(45deg, #141EAC, #ff7f00) border-box; */
  position: relative;
}

.gradient-border::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 2px;
  border-radius: inherit;
  background: linear-gradient(45deg, #141eac, #ff7f00);
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: xor;
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  pointer-events: none;
}

.circle-background {
  background: linear-gradient(to bottom,
      transparent 0%,
      rgba(0, 0, 0, 0.1) 30%,
      rgba(0, 0, 0, 0.9) 100%);
}
</style>