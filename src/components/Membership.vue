<template>
    <div id="membership" class="flex flex-col items-center justify-center gap-[40px] md:gap-[45px] lg:gap-[50px] mt-[60px] md:mt-[80px] lg:mt-[100px] px-4">
        <h2 class="text-center text-[28px] md:text-[36px] lg:text-[40px] text-[#ff7f00] font-bold">Membership</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
            <div v-for="membership in MembershipData"
                class="card-border flex h-full w-full min-w-[260px] mx-auto flex-col items-center justify-between gap-4 md:gap-5 rounded-[30px] md:rounded-[35px] lg:rounded-[40px] px-[15px] md:px-[12px] lg:px-[10px] py-[30px] md:py-[35px] lg:py-[40px]">
                <div class="flex flex-col items-center justify-center gap-4 md:gap-5">
                    
                    <div class="orange-underline px-6 md:px-8 lg:px-10 pb-3 md:pb-4 lg:pb-5 flex items-center justify-center">

                        <div class="gradient-border circle-background flex items-center justify-center rounded-full p-2 md:p-3">
                            <div class="gradient-border flex items-center justify-center rounded-full p-2 md:p-3">
                                <div class="gradient-border flex items-center justify-center rounded-full p-2 md:p-3">
                                    <div class="flex h-[36px] w-[36px] md:h-[40px] md:w-[40px] lg:h-[44px] lg:w-[44px] items-center justify-center rounded-full">
                                        <img :src="membership.icon" :alt="membership.title" class="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p class="mb-[10px] md:mb-[12px] lg:mb-[14px] px-6 md:px-8 lg:px-10 pb-3 md:pb-4 lg:pb-5 text-[22px] md:text-[26px] lg:text-[30px] font-inter font-[800] text-white text-center">
                        {{ membership.title }}
                    </p>
                </div>
                <button @click="openModal(membership)"
                    class="hover:cursor-pointer px-[20px] md:px-[24px] lg:px-[28px] py-[8px] md:py-[9px] lg:py-[10px] flex items-center justify-center text-white text-[16px] md:text-[18px] lg:text-[20px] font-[800] rounded-[10px] gradient-button-border">
                    Get Started
                </button>
            </div>
        </div>
    </div>
    <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-[#00000099] p-4"
        @click="closeModal">
        <div class="modal-content rounded-[15px] md:rounded-[20px] w-full max-w-[350px] md:max-w-[500px] lg:max-w-[800px] max-h-[90vh]" @click.stop>

            <!-- Modal Body -->
            <div
                class="gradient-border flex flex-col items-start justify-center w-full max-h-[90vh] px-[20px] md:px-[30px] lg:px-[16px] py-[20px] md:py-[26px] lg:py-[32px] relative bg-[#000000e6] rounded-[30px] md:rounded-[35px] lg:rounded-[40px]">
                <button @click="closeModal"
                    class="hover:cursor-pointer text-white hover:text-[#ff7f00] transition-colors absolute top-3 right-3 md:top-4 md:right-4 lg:top-6 lg:right-6">
                    <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12">
                        </path>
                    </svg>
                </button>
                <h1 class="w-full text-center text-[28px] md:text-[34px] lg:text-[40px] font-[600] text-white mb-3 md:mb-4">{{ selectedMembership?.title }}</h1>
                <h2 class="w-full text-center text-[22px] md:text-[25px] lg:text-[28px] text-white mb-4 md:mb-5 lg:mb-6">{{ selectedMembership?.price }}</h2>
                <p class="text-[14px] md:text-[15px] lg:text-[16px] text-white mb-4 md:mb-5">{{ selectedMembership?.description }}</p>
                <ul class="space-y-1 pl-3 md:pl-4">
                    <li v-for="item in selectedMembership.content" :key="item"
                        class="flex items-start gap-2 md:gap-3 text-white">
                        <div class="w-[4px] h-[4px] md:w-[5px] md:h-[5px] lg:w-[6px] lg:h-[6px] bg-white rounded-full mt-2 flex-shrink-0"></div>
                        <span class="text-[14px] md:text-[15px] lg:text-[16px]">{{ item }}</span>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
const MembershipData = [
    {
        icon: "/individual.svg",
        title: "Individual",
        price: "$250/yearly",
        content: [
            "Access to NJITA networking events",
            "Member directory listing",
            "Newsletter subscription",
            "Discounted event tickets",
            "Professional development opportunities",
            "NJITA Personal DAO membership"
        ]
    },
    {
        icon: "/corporate.svg",
        title: "Corporate Sponsor",
        price: "$5,000/yearly",
        content: [
            "All Individual benefits",
            "Company profile on NJITA website",
            "Priority sponsorship opportunities",
            "5 individual memberships",
            "Speaking opportunities at events",
            "Access to talent pipeline",
            "5 NJITA Personal DAO memberships"
        ]
    },
    {
        icon: "/foundational.svg",
        title: "Foundational Sponsor",
        price: "$10,000/yearly",
        content: [
            "All Corporate Sponsor benefits",
            "Advisory Board participation",
            "Strategic partnership opportunities",
            "10 individual memberships",
            "Featured placement in all NJITA materials",
            "Custom event hosting opportunities",
            "10 NJITA Personal DAO memberships"
        ]
    }
]

import { onMounted, ref } from 'vue'

// Modal state
const isModalOpen = ref(false)
const selectedMembership = ref<any>(null)

// Modal functions
const openModal = (member: any) => {
    selectedMembership.value = member
    isModalOpen.value = true
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'
}

const closeModal = () => {
    isModalOpen.value = false
    selectedMembership.value = null
    // Restore body scroll
    document.body.style.overflow = 'auto'
}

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