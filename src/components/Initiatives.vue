<template>
    <div id="initiatives" class="mt-[60px] md:mt-[80px] lg:mt-[100px] mx-auto max-w-[1240px] px-4 flex flex-col gap-[15px] md:gap-[20px]">
        <h2 class="text-center text-[28px] md:text-[36px] lg:text-[40px] text-[#ff7f00] font-bold">Initiatives</h2>

        <div class="relativeflex overflow-hidden rounded-[40px] md:rounded-[50px] lg:rounded-[60px]">
            <div class="flex w-full h-full transition-transform duration-500 ease-in-out"
                :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
                <div v-for="(initiative, index) in InitiativesData" :key="index"
                    class="relative w-full flex-shrink-0 rounded-[40px] md:rounded-[50px] lg:rounded-[60px]">
                    <div class="absolute top-0 left-0 w-full h-fit z-20">
                        <img src="/news1-SV9QcLet.png" :alt="initiative.title" class="w-full object-cover rounded-t-[40px] md:rounded-t-[50px] lg:rounded-t-[60px]" />
                    </div>
                    <div
                        class="card-border flex flex-col items-start justify-center gap-[15px] md:gap-[18px] rounded-[40px] md:rounded-[50px] lg:rounded-[60px] p-4 md:p-8 lg:p-10 pt-[140px] md:pt-[260px] lg:pt-[400px]">
                        <div>
                            <p class="text-[22px] md:text-[26px] lg:text-[30px] font-[800] text-white">{{ initiative.title }}</p>
                            <p class="text-[18px] md:text-[20px] lg:text-[22px] text-[#ff7f00] my-2">Program Overview</p>
                            <p class="text-[16px] md:text-[17px] lg:text-[18px] text-white py-[8px] md:py-[10px]">{{ initiative.description }}</p>
                        </div>

                        <!-- CTA Button -->
                        <button @click="openModal(initiative)"
                            class="hover:cursor-pointer min-w-[200px] md:min-w-[250px] lg:min-w-[285px] w-fit h-12 md:h-14 lg:h-15 flex items-center justify-center text-white text-[16px] md:text-[18px] lg:text-[20px] font-[800] rounded-[20px] gradient-button-border">
                            READ MORE
                        </button>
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
                :disabled="currentSlide === InitiativesData.length - 1">
                <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
            </button>
        </div>
    </div>

    <!-- Modal -->
    <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-[#00000099] p-4" @click="closeModal">
      <div class="modal-content rounded-[15px] md:rounded-[20px] w-full max-w-[350px] md:max-w-[500px] lg:max-w-[800px] max-h-[90vh]" @click.stop>
        
        <!-- Modal Body -->
        <div class="gradient-border flex w-full max-h-[90vh] px-[20px] md:px-[35px] lg:px-[50px] py-[20px] md:py-[26px] lg:py-[32px] relative bg-[#000000e6] rounded-[30px] md:rounded-[35px] lg:rounded-[40px]">
          <button @click="closeModal" class="hover:cursor-pointer text-white hover:text-[#ff7f00] transition-colors absolute top-3 right-3 md:top-4 md:right-4 lg:top-6 lg:right-6">
            <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
          <div class="flex-grow flex flex-col items-start justify-start gap-4 md:gap-5 lg:gap-6 px-[10px] md:px-[12px] lg:px-[15px] overflow-y-auto">
            <h2 class="text-[20px] md:text-[22px] lg:text-[24px] font-[600] text-white mt-2 md:mt-3 mb-2">{{ selectedInitiative?.title }}</h2>
            <p class="text-[14px] md:text-[15px] lg:text-[16px] text-white">Program Overview</p>
            <p class="text-[14px] md:text-[15px] lg:text-[16px] text-white">{{ selectedInitiative?.description }}</p>
            <div class="bg-[#ffffff0d] rounded-[12px] md:rounded-[14px] lg:rounded-[16px] w-full p-3 md:p-4 flex flex-col items-start justify-center gap-3 md:gap-4" v-for="detail in selectedInitiative?.details" :key="detail.title">
                <h3 class="text-[16px] md:text-[17px] lg:text-[18px] font-bold text-white">{{ detail.title }}</h3>
                <ul class="space-y-1 pl-3 md:pl-4" v-if="detail.data.length > 1">
                    <li v-for="item in detail.data" :key="item" class="flex items-start gap-2 md:gap-3 text-white">
                        <div class="w-[4px] h-[4px] md:w-[5px] md:h-[5px] lg:w-[6px] lg:h-[6px] bg-white rounded-full mt-2 flex-shrink-0"></div>
                        <span class="text-[14px] md:text-[15px] lg:text-[16px]">{{ item }}</span>
                    </li>
                </ul>
                <p v-else class="text-[14px] md:text-[15px] lg:text-[16px] text-white">{{ detail.data[0] }}</p>
            </div>
          </div>
        </div>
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

const InitiativesData = [
    {
        title: "Blockchain, AI and Beyond: A Crypto Crash Course",
        description: "The course bridges the knowledge gap between emerging technology and practical implementation, focusing on blockchain's utility for both public services and private enterprise. Tailored sessions address specific needs of municipalities and businesses of all sizes.",
        details: [
            {
                title: "Key Components",
                data: [
                    "Municipality-focused modules demonstrating blockchain applications in public records, voting systems, and administrative processes",
                    "Business-centric training covering smart contracts, supply chain management, and secure transactions",
                    "Interactive workshops combining blockchain fundamentals with AI integration",
                    "Case studies highlighting successful blockchain implementations in government and commerce"
                ]
            },
            {
                title: "Delivery Method",
                data: [
                    "In-person and virtual sessions",
                    "Hands-on demonstrations",
                    "Customized consulting for specific use cases",
                    "Peer networking opportunities"
                ]
            },
            {
                title: "Expected Outcomes",
                data: [
                    "Participants will understand blockchain's practical applications, identify implementation opportunities, and develop strategies for technology adoption within their organizations."
                ]
            },
            {
                title: "Target Reach",
                data: [
                    "Municipal governments",
                    "Local businesses",
                    "State agencies",
                    "Regional enterprises",
                    "Community organizations"
                ]
            },
            {
                title: "Membership",
                data: [
                    "Individual Membership - $250 per year (2025)",
                    "Corporate Membership - $5,000 per year (2025)"
                ]
            },
            {
                title: "Sponsorship",
                data: [
                    "Founding Visionary Sponsor - $15,000/year",
                    "Founding Innovation Sponsor - $10,000/year"
                ]
            },
            {
                title: "Terms & Conditions",
                data: [
                    "6 or 12-month commitment options",
                    "Flexible payment terms available",
                    "Content guidelines provided",
                    "Simple renewal process",
                    "Performance metrics provided",
                    "30-day notification for changes"
                ]
            }
        ]
    },
    {
        title: "Driving the Future!",
        description: "The New Jersey Innovation and Technology Alliance is making a mark on the technological landscape...",
        details: [
            {
                title: "Our Vision",
                data: [
                    "We aim to position New Jersey at the forefront of innovation and technology, fostering a culture where collaboration and advancement drive sustainable growth for all communities."
                ]
            },
            {
                title: "Key Initiatives",
                data: [
                    "AI-driven workforce development",
                    "Green technology adoption for local industries",
                    "Public-private partnerships in transportation innovation"
                ]
            },
            {
                title: "Get Involved",
                data: [
                    "Learn how you can join our mission to push boundaries, foster collaboration, and usher in a new era of technological excellence in New Jersey."
                ]
            }
        ]
    }
]

const nextSlide = () => {
    if (currentSlide.value < InitiativesData.length - 1) {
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