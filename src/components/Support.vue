<template>
    <div id="support" class="mt-[60px] md:mt-[80px] lg:mt-[100px] max-w-[1240px] mx-auto px-4 flex flex-col items-center justify-center gap-[8px] md:gap-[10px]">
        <h2 class="text-[28px] md:text-[36px] lg:text-[40px] font-[800] text-[#ff7f00]">Support</h2>
        <div class="p-[8px] md:p-[10px] flex flex-col items-center justify-center gap-[15px] md:gap-[20px]">
            <div class="flex flex-col items-start justify-center">
                <p class="text-[18px] md:text-[20px] lg:text-[22px] font-[400] text-white text-center md:text-left">We greatly appreciate your support in helping us achieve
                    our mission to foster innovation and technological advancement in New Jersey. There are several ways
                    you can contribute to the cause, including online donations.</p>
                <p class="text-[18px] md:text-[20px] lg:text-[22px] font-[400] text-white text-center md:text-left">Your generous contributions, regardless of the method you
                    choose will help us continue our important work!</p>
            </div>
            <div class="card-border mx-[15px] md:mx-[26px] w-full rounded-[30px] md:rounded-[35px] lg:rounded-[40px] p-[10px] md:p-[40px] lg:p-[50px]">
                <!-- Tab Selector -->
                <div class="mb-8 md:mb-10 lg:mb-12 flex flex-wrap justify-center gap-4 md:gap-6">
                    <button
                        class="wallet-tab-button active cursor-pointer transition-all duration-300 flex flex-col items-center justify-center px-[40px] md:px-[50px] lg:px-[60px] hover:scale-105"
                        data-tab="btc">
                        <div
                            class="gradient-border circle-background flex items-center justify-center rounded-full p-2 md:p-3">
                            <div class="gradient-border flex items-center justify-center rounded-full p-2 md:p-3">
                                <div class="gradient-border flex items-center justify-center rounded-full p-2 md:p-3">
                                    <div class="flex h-[36px] w-[36px] md:h-[40px] md:w-[40px] lg:h-[44px] lg:w-[44px] items-center justify-center rounded-full">
                                        <img src="/bitcoin.svg" alt="bitcoin" class="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p class="text-[12px] md:text-[13px] lg:text-[14px] mt-2 text-white mb-4 md:mb-5 lg:mb-6">BTC Donation</p>
                    </button>
                    <button
                        class="wallet-tab-button cursor-pointer transition-all duration-300 flex flex-col items-center justify-center px-[40px] md:px-[50px] lg:px-[60px] hover:scale-105"
                        data-tab="icp">
                        <div
                            class="gradient-border circle-background flex items-center justify-center rounded-full p-2 md:p-3">
                            <div class="gradient-border flex items-center justify-center rounded-full p-2 md:p-3">
                                <div class="gradient-border flex items-center justify-center rounded-full p-2 md:p-3">
                                    <div class="flex h-[36px] w-[36px] md:h-[40px] md:w-[40px] lg:h-[44px] lg:w-[44px] items-center justify-center rounded-full">
                                        <img src="/icp.svg" alt="icp" class="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p class="text-[12px] md:text-[13px] lg:text-[14px] mt-2 text-white mb-4 md:mb-5 lg:mb-6">ICP Donation</p>
                    </button>
                </div>

                <!-- Tab Content -->
                <div class="tab-content-container">
                    <!-- BTC Tab -->
                    <div id="btc" class="wallet-tab-content active">
                        <div class="flex flex-col items-center justify-center gap-[20px] md:gap-[25px] px-[20px] md:px-[50px] lg:px-[100px]">
                            <div class="flex flex-col items-center justify-center gap-[25px] md:gap-[30px] lg:gap-[35px]">
                                <p class="text-[22px] md:text-[24px] lg:text-[26px] font-[800] text-white text-center">Bitcoin (BTC) Donation</p>
                                <div class="flex flex-col items-center justify-center gap-[12px] md:gap-[15px]">
                                    <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white text-center">When you donate Bitcoin, it will be
                                        automatically converted to ckBTC (Chain-Key Bitcoin). ckBTC is a layer 2
                                        solution for Bitcoin that offers:</p>
                                    <div class="flex flex-col items-center justify-center">
                                        <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white">- Fast transactions with 3-second
                                            finality</p>
                                        <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white">- Lower fees</p>
                                        <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white">- Improved scalability</p>
                                    </div>
                                    <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white text-center">Your donation will have the same value
                                        as Bitcoin but with enhanced efficiency.</p>
                                </div>
                            </div>
                            <div class="relative p-4 md:p-5 flex flex-col items-center justify-center bg-[#ffffff1a] rounded-[8px] md:rounded-[10px] w-full">
                                <button @click="copyToClipboard('bc1qamapwc25q85gjl9ffjskr7m0xhw9zn2qg2fgc8', 'btc')" 
                                        class="absolute top-2 right-2 hover:cursor-pointer p-2 hover:bg-[#ff7f00] rounded-lg transition-colors duration-200"
                                        :class="{ 'bg-green-600': copiedAddress === 'btc' }">
                                    <svg v-if="copiedAddress !== 'btc'" class="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                                    </svg>
                                    <svg v-else class="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                </button>
                                <h4 class="text-[18px] md:text-[19px] lg:text-[20px] font-[700] text-white mb-[8px] md:mb-[10px]">Bitcoin (BTC)</h4>
                                <img src="/bitcoin-uFoxsQG2.svg" alt="Bitcoin (BTC)" class="w-[120px] h-[120px] md:w-[130px] md:h-[130px] lg:w-[150px] lg:h-[150px] object-cover rounded-[8px] md:rounded-[10px]" />
                                <div class="flex items-center gap-2 md:gap-3 my-[8px] md:my-[10px]">
                                    <p class="text-[14px] md:text-[15px] lg:text-[16px] font-[500] text-white break-all text-center">bc1qamapwc25q85gjl9ffjskr7m0xhw9zn2qg2fgc8</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- ICP Tab -->
                    <div id="icp" class="wallet-tab-content">
                        <div class="flex flex-col items-center justify-center gap-[20px] md:gap-[25px] px-[20px] md:px-[50px] lg:px-[100px]">
                            <div class="flex flex-col items-center justify-center gap-[25px] md:gap-[30px] lg:gap-[35px]">
                                <p class="text-[22px] md:text-[24px] lg:text-[26px] font-[800] text-white text-center">Internet Computer Protocol (ICP) Donation</p>
                                <div class="flex flex-col items-center justify-center gap-[12px] md:gap-[15px]">
                                    <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white text-center">We gladly accept ICP tokens. Your ICP donations will be:</p>
                                    <div class="flex flex-col items-center justify-center">
                                        <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white">- Used to create a neuron</p>
                                        <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white">- Staked to support the network and potentially earn rewards</p>
                                        <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white">- Converted into cycles to keep our website running</p>
                                    </div>
                                    <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-white text-center">By donating ICP, you're not only supporting us but also contributing to the growth of the Internet Computer ecosystem.</p>
                                </div>
                            </div>
                            <div class="relative p-4 md:p-5 flex flex-col items-center justify-center bg-[#ffffff1a] rounded-[8px] md:rounded-[10px] w-full">
                                <button @click="copyToClipboard('7eqkj-hyybk-ij5gg-rzpyj-w5w44-fvudi-egirp-i6743-rgi3g-4my4n-3qe', 'ckbtc')" 
                                        class="absolute top-2 right-2 hover:cursor-pointer p-2 hover:bg-[#ff7f00] rounded-lg transition-colors duration-200"
                                        :class="{ 'bg-green-600': copiedAddress === 'ckbtc' }">
                                    <svg v-if="copiedAddress !== 'ckbtc'" class="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                                    </svg>
                                    <svg v-else class="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                </button>
                                <h4 class="text-[18px] md:text-[19px] lg:text-[20px] font-[700] text-white mb-[8px] md:mb-[10px]">ckBTC</h4>
                                <img src="/ckbtc.svg" alt="ckBTC" class="w-[120px] h-[120px] md:w-[130px] md:h-[130px] lg:w-[150px] lg:h-[150px] object-cover rounded-[8px] md:rounded-[10px]" />
                                <div class="flex items-center gap-2 md:gap-3 my-[8px] md:my-[10px]">
                                    <p class="text-[14px] md:text-[15px] lg:text-[16px] font-[500] text-white break-all text-center">7eqkj-hyybk-ij5gg-rzpyj-w5w44-fvudi-egirp-i6743-rgi3g-4my4n-3qe</p>
                                </div>
                            </div>

                            <div class="relative p-4 md:p-5 flex flex-col items-center justify-center bg-[#ffffff1a] rounded-[8px] md:rounded-[10px] w-full">
                                <button @click="copyToClipboard('1d62dbe18a2788f7d9515d09b2a073588a37fdeb2f4cc7136ac92aaa2ec76f47', 'icp')" 
                                        class="absolute top-2 right-2 hover:cursor-pointer p-2 hover:bg-[#ff7f00] rounded-lg transition-colors duration-200"
                                        :class="{ 'bg-green-600': copiedAddress === 'icp' }">
                                    <svg v-if="copiedAddress !== 'icp'" class="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                                    </svg>
                                    <svg v-else class="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                </button>
                                <h4 class="text-[18px] md:text-[19px] lg:text-[20px] font-[700] text-white mb-[8px] md:mb-[10px]">ICP</h4>
                                <img src="/icpqr.svg" alt="ICP" class="w-[120px] h-[120px] md:w-[130px] md:h-[130px] lg:w-[150px] lg:h-[150px] object-cover rounded-[8px] md:rounded-[10px]" />
                                <div class="flex items-center gap-2 md:gap-3 my-[8px] md:my-[10px]">
                                    <p class="text-[14px] md:text-[15px] lg:text-[16px] font-[500] text-white break-all text-center">1d62dbe18a2788f7d9515d09b2a073588a37fdeb2f4cc7136ac92aaa2ec76f47</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'

onMounted(() => {
  const tabButtons = document.querySelectorAll('.wallet-tab-button')
  const tabContents = document.querySelectorAll('.wallet-tab-content')

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab')

      // Remove active class from all buttons and contents
      tabButtons.forEach(btn => btn.classList.remove('active'))
      tabContents.forEach(content => content.classList.remove('active'))

      // Add active class to clicked button
      button.classList.add('active')

      // Show corresponding content
      if (targetTab === 'icp') {
        document.getElementById('icp')?.classList.add('active')
      } else if (targetTab === 'btc') {
        document.getElementById('btc')?.classList.add('active')
      }
    })
  })

})

const copiedAddress = ref<string | null>(null)

const copyToClipboard = async (text: string, addressType: string) => {
    try {
        await navigator.clipboard.writeText(text)
        copiedAddress.value = addressType
        
        // Reset the copied state after 2 seconds
        setTimeout(() => {
            copiedAddress.value = null
        }, 2000)
    } catch (err) {
        console.error('Failed to copy:', err)
    }
}
</script>
<style scoped>
.wallet-tab-button {
  position: relative;
}

.wallet-tab-button.active::after {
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
.wallet-tab-content {
  display: none;
  animation: fadeIn 0.3s ease-in-out;
}

.wallet-tab-content.active {
  display: block;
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

.gradient-border {
    border: 0px solid transparent;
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

/* Modal Styles */
.modal-content {
    animation: modalSlideIn 0.3s ease-out;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

@keyframes modalSlideIn {
    from {
        opacity: 0;
        transform: scale(0.9) translateY(-20px);
    }

    to {
        opacity: 1;
        transform: scale(1) translateY(0);
    }
}

/* Modal backdrop animation */
.fixed.inset-0 {
    animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

/* Scrollbar styling for modal */
.modal-content::-webkit-scrollbar {
    width: 8px;
}

.modal-content::-webkit-scrollbar-track {
    background: #282421;
    border-radius: 4px;
}

.modal-content::-webkit-scrollbar-thumb {
    background: #ff7f00;
    border-radius: 4px;
}

.modal-content::-webkit-scrollbar-thumb:hover {
    background: #ff9500;
}

/* Responsive adjustments */
@media (max-width: 768px) {

    .gradient-button-border {
        min-width: 200px;
    }

    .modal-content {
        max-width: 95vw;
        margin: 0 1rem;
    }
}
</style>