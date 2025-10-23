<template>
    <div id="faqs" class="my-[60px] md:my-[80px] lg:my-[100px] mx-auto max-w-[1240px] px-4 flex flex-col gap-[8px] md:gap-[10px]">
        <h2 class="text-[28px] md:text-[36px] lg:text-[40px] font-[800] text-[#ff7f00] text-center">FAQs</h2>
        <div class="p-[8px] md:p-[10px] flex flex-col items-center justify-center gap-[15px] md:gap-[20px]">
            <div class="space-y-3 md:space-y-4">
                <div 
                    v-for="(faq, index) in faqs" 
                    :key="index"
                    class="faq-item"
                >
                    <button 
                        @click="toggleFaq(index)"
                        class="faq-question w-full text-left p-4 md:p-5 lg:p-6 rounded-[15px] md:rounded-[18px] lg:rounded-[20px] transition-all duration-300 hover:bg-[#ffffff05]"
                        :class="{ 'bg-[#ffffff08]': faq.isOpen }"
                    >
                        <div class="flex items-center justify-between">
                            <h3 class="text-[18px] md:text-[19px] lg:text-[20px] font-[700] text-white pr-3 md:pr-4">{{ faq.question }}</h3>
                            <div class="faq-icon flex-shrink-0">
                                <svg 
                                    class="w-5 h-5 md:w-6 md:h-6 text-[#ff7f00] transition-transform duration-300"
                                    :class="{ 'rotate-180': faq.isOpen }"
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                >
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                </svg>
                            </div>
                        </div>
                    </button>
                    
                    <div 
                        class="faq-answer overflow-hidden transition-all duration-300"
                        :class="faq.isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'"
                    >
                        <div class="px-4 md:px-5 lg:px-6 pb-4 md:pb-5 lg:pb-6">
                            <div class="p-4 md:p-5 lg:p-6">
                                <p class="text-[15px] md:text-[15px] lg:text-[16px] leading-relaxed text-white">{{ faq.answer }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const faqs = ref([
    {
        question: "What is the New Jersey Innovation and Technology Alliance (NJITA)?",
        answer: "The New Jersey Innovation and Technology Alliance (NJITA) is a non-profit organization dedicated to fostering innovation, collaboration, and growth within New Jersey's technology ecosystem. We connect entrepreneurs, startups, established companies, and investors to create a thriving tech community that drives economic prosperity and technological advancement throughout the state.",
        isOpen: false
    },
    {
        question: "How can I become a member of NJITA?",
        answer: "Membership in NJITA is open to individuals, startups, established companies, and organizations interested in advancing technology and innovation in New Jersey. We offer Individual Membership for $250 per year and Corporate Membership for $5,000 per year. Both memberships provide access to our network, events, resources, and exclusive benefits. You can apply for membership through our website or contact us directly.",
        isOpen: false
    },
    {
        question: "What programs and initiatives does NJITA offer?",
        answer: "NJITA offers several key programs including our Blockchain, AI and Beyond educational initiative, startup acceleration programs, networking events, educational workshops, talent development initiatives, and policy advocacy efforts. We also provide mentorship opportunities, funding connections, and collaborative spaces for innovation. Our programs are designed to support the entire technology ecosystem from early-stage startups to established enterprises.",
        isOpen: false
    },
    {
        question: "How does NJITA support startups and entrepreneurs?",
        answer: "NJITA provides comprehensive support for startups and entrepreneurs through our acceleration programs, mentorship networks, funding opportunities, and educational resources. We offer 12-week intensive programs with access to over $2M in funding networks, 1-on-1 mentorship sessions, co-working space access, pitch deck development, and investor networking events. Our goal is to help innovative companies scale and succeed in New Jersey's competitive market.",
        isOpen: false
    },
    {
        question: "What is NJITA's role in blockchain and cryptocurrency education?",
        answer: "NJITA is at the forefront of blockchain and cryptocurrency education in New Jersey. Our 'Blockchain, AI and Beyond' program provides comprehensive training on blockchain applications for both public services and private enterprise. We offer municipality-focused modules demonstrating blockchain applications in public records and voting systems, business-centric training covering smart contracts and supply chain management, and interactive workshops combining blockchain fundamentals with AI integration.",
        isOpen: false
    },
    {
        question: "How can I donate to support NJITA's mission?",
        answer: "NJITA accepts donations in multiple forms to support our mission. We accept Bitcoin (BTC) donations which are automatically converted to ckBTC for enhanced efficiency, and ICP (Internet Computer Protocol) tokens which are used to create neurons, support the network, and convert into cycles to keep our website running. All donations help us continue our important work in fostering innovation and technological advancement in New Jersey.",
        isOpen: false
    },
    {
        question: "What networking and event opportunities does NJITA provide?",
        answer: "NJITA hosts regular networking events, educational workshops, and industry meetups throughout New Jersey. Our events bring together entrepreneurs, investors, tech professionals, and industry leaders to share knowledge, build partnerships, and collaborate on innovative projects. We also organize specialized workshops covering topics like fundraising, product development, scaling strategies, and emerging technologies.",
        isOpen: false
    },
    {
        question: "How does NJITA contribute to New Jersey's economic development?",
        answer: "NJITA contributes to New Jersey's economic development by attracting and retaining technology companies and talent, advocating for technology-friendly policies, supporting workforce development programs, and fostering innovation hubs throughout the state. We work with state and local governments to create an environment that supports tech growth, provide resources for skill development, and connect businesses with opportunities for expansion and collaboration.",
        isOpen: false
    },
    {
        question: "Can I volunteer or get involved with NJITA?",
        answer: "Yes! NJITA welcomes volunteers and community involvement. We have opportunities for professionals to serve as mentors, speakers at events, workshop facilitators, and advisory board members. We also seek volunteers for event organization, content development, and community outreach. If you're interested in getting involved, please contact us through our website or attend one of our events to learn more about volunteer opportunities.",
        isOpen: false
    },
    {
        question: "How does NJITA stay updated with the latest technology trends?",
        answer: "NJITA maintains its position at the forefront of technology through partnerships with leading tech companies, universities, and research institutions. Our team includes experts in blockchain, AI, cybersecurity, and emerging technologies. We regularly participate in industry conferences, collaborate with technology leaders, and conduct research on emerging trends to ensure our programs and initiatives remain current and relevant to the evolving technology landscape.",
        isOpen: false
    }
])

const toggleFaq = (index: number) => {
    if (faqs.value[index]) {
        faqs.value[index].isOpen = !faqs.value[index].isOpen
    }
}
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

.faq-item {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.faq-item:last-child {
    border-bottom: none;
}

.faq-question {
    transition: all 0.3s ease;
}

.faq-question:hover {
    background-color: rgba(255, 255, 255, 0.05);
}

.faq-icon {
    transition: transform 0.3s ease;
}

.faq-answer {
    transition: max-height 0.3s ease, opacity 0.3s ease;
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .faq-question h3 {
        font-size: 18px;
        line-height: 1.4;
    }
    
    .faq-question {
        padding: 1rem;
    }
    
    .card-border {
        padding: 1.5rem;
    }
}
</style>