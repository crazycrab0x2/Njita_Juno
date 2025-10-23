<template>
    <div id="nuance" class="mt-[60px] md:mt-[80px] lg:mt-[100px] mx-auto max-w-[1240px] px-4 flex flex-col gap-[15px] md:gap-[20px]">
        <h2 class="text-center text-[28px] md:text-[36px] lg:text-[40px] text-[#ff7f00] font-bold">Nuance Articles</h2>

        <div class="flex overflow-hidden rounded-lg">
            <div class="flex-grow flex h-full transition-transform duration-500 ease-in-out"
                :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
                <div v-for="(article, index) in NuanceData" :key="index"
                    class="relative w-full flex-shrink-0 rounded-[40px] md:rounded-[50px] lg:rounded-[60px]">
                    <div class="absolute top-0 left-0 w-full h-fit z-20">
                        <img src="/NJITA-CZ9-Nt_N.svg" :alt="article.title" class="w-full h-[200px] md:h-[300px] lg:h-[374px] object-cover rounded-t-[40px] md:rounded-t-[50px] lg:rounded-t-[60px]" />
                    </div>
                    <div
                        class="card-border flex flex-col items-start justify-center gap-[15px] md:gap-[18px] rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-6 md:p-8 lg:p-10 pt-[220px] md:pt-[320px] lg:pt-[414px]">
                        <h3 class="text-[22px] md:text-[26px] lg:text-[30px] font-[800] text-white">{{ article.title }}</h3>
                        <p class="text-[18px] md:text-[20px] lg:text-[22px] font-[400] text-[#ff7f00] my-2">{{ article.description }}</p>
                        <p class="text-[16px] md:text-[17px] lg:text-[18px] font-[400] text-[#aaaaaa] py-[8px] md:py-[10px]">{{ article.date }}</p>
                        <div class="w-full flex items-center justify-center md:justify-end mt-6 md:mt-8">
                            <a :href="article.link" target="_blank"
                                class="hover:cursor-pointer min-w-[200px] md:min-w-[250px] lg:min-w-[285px] w-fit h-12 md:h-14 lg:h-15 flex items-center justify-center text-white text-[16px] md:text-[18px] lg:text-[20px] font-[800] rounded-[20px] gradient-button-border">
                                READ MORE
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="flex items-center justify-center md:justify-end gap-[10px]">
            <!-- Navigation Arrows -->
            <button @click="previousSlide"
                class="cursor-pointer bg-[#ff7f00] hover:bg-[#ff9500] text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center transition-colors duration-300"
                :disabled="currentSlide === 0">
                <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                </svg>
            </button>

            <button @click="nextSlide"
                class="cursor-pointer bg-[#ff7f00] hover:bg-[#ff9500] text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center transition-colors duration-300"
                :disabled="currentSlide === NuanceData.length - 1">
                <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
            </button>
        </div>
    </div>

</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const currentSlide = ref(0)

// Modal state
const isModalOpen = ref(false)
const selectedInitiative = ref<any>(null)

// Modal functions
const openModal = (initiative: any) => {
    selectedInitiative.value = initiative
    isModalOpen.value = true
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'
}

const closeModal = () => {
    isModalOpen.value = false
    selectedInitiative.value = null
    // Restore body scroll
    document.body.style.overflow = 'auto'
}

const NuanceData = [
    {
        title: "AI meets ICP: Reimagining Smart City Infrastructure",
        description: "AI agents and ICP's decentralized framework are revolutionizing city services, promising to transform how citizens interact with local government.",
        date: "2/6/2025",
        link: "https://nuance.xyz/njitalliance/12525-434go-diaaa-aaaaf-qakwq-cai/ai-meets-icp-reimagining-smart-city-infrastructurea"
    }
]


const nextSlide = () => {
    if (currentSlide.value < NuanceData.length - 1) {
        currentSlide.value++
    }
}

const previousSlide = () => {
    if (currentSlide.value > 0) {
        currentSlide.value--
    }
}

// Keyboard support for modal
onMounted(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && isModalOpen.value) {
            closeModal()
        }
    }

    document.addEventListener('keydown', handleKeyDown)

    // Cleanup function
    return () => {
        document.removeEventListener('keydown', handleKeyDown)
    }
})

</script>

<style scoped>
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