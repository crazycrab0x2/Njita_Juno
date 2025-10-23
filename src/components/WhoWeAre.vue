<template>
    <div id="who-we-are" class="mx-auto mt-[60px] md:mt-[80px] lg:mt-[100px] max-w-[1240px] px-4">
        <div class="text-center">
            <h2 class="mb-4 text-[28px] md:text-[36px] lg:text-[40px] font-bold text-[#ff7f00]">Who We Are</h2>
        </div>

        <!-- Tab Selector -->
        <div class="mb-8 md:mb-10 lg:mb-12 flex flex-wrap justify-center gap-3 md:gap-4">
            <button
                class="wwa-tab-button orange-underline h-[40px] md:h-[44px] w-[150px] md:w-[180px] lg:w-[200px] cursor-pointer text-[14px] md:text-[16px] font-[800] text-white transition-all duration-300 hover:bg-[#ffffff05]"
                data-tab="board-of-directors">
                Board of Directors
            </button>
            <button
                class="wwa-tab-button h-[40px] md:h-[44px] w-[150px] md:w-[180px] lg:w-[200px] cursor-pointer text-[14px] md:text-[16px] font-[800] text-white transition-all duration-300 hover:bg-[#ffffff05]"
                data-tab="our-team">
                Our Team
            </button>
            <button
                class="wwa-tab-button h-[40px] md:h-[44px] w-[150px] md:w-[180px] lg:w-[200px] cursor-pointer text-[14px] md:text-[16px] font-[800] text-white transition-all duration-300 hover:bg-[#ffffff05]"
                data-tab="advisory-board">
                Advisory Board
            </button>
        </div>

        <!-- Tab Content -->
        <div class="tab-content-container">
            <!-- Board of Directors Tab -->
            <div id="board-of-directors" class="wwa-tab-content active">
                <div class="flex flex-col items-center justify-center gap-6 md:gap-8">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                        <div v-for="member in BoardOfDirectorsData"
                            class="card-border flex h-full w-full min-w-[360px] mx-auto flex-col items-center justify-start gap-4 md:gap-5 rounded-[30px] md:rounded-[35px] lg:rounded-[40px] px-[15px] md:px-[20px] lg:px-[5px] py-[30px] md:py-[35px] lg:py-[40px]">
                            <div class="w-full flex flex-col items-center justify-center gap-4 md:gap-5">
                                <div
                                    class="w-[80%] orange-underline mb-3 md:mb-4 lg:mb-5 pb-3 md:pb-4 lg:pb-5 flex items-center justify-center">
                                    <div
                                        class="gradient-border circle-background flex h-[90px] w-[90px] md:h-[100px] md:w-[100px] lg:h-[116px] lg:w-[116px] items-center justify-center rounded-full">
                                        <img :src="member.avatar" alt="mission"
                                            class="h-full w-full object-cover rounded-full" />
                                    </div>
                                </div>
                            </div>
                            <div class="flex flex-grow flex-col items-center justify-center">
                                <h3 class="text-[24px] md:text-[27px] lg:text-[30px] font-[800] text-white text-center">
                                    {{ member.name }}</h3>
                                <p class="text-[16px] md:text-[17px] lg:text-[18px] text-white text-center">{{
                                    member.title }}</p>
                                <button @click="openModal(member)"
                                    class="hover:cursor-pointer min-w-[200px] md:min-w-[250px] lg:min-w-[285px] w-fit h-12 md:h-14 lg:h-15 flex items-center justify-center text-white text-[16px] md:text-[18px] lg:text-[20px] font-[800] rounded-[20px] gradient-button-border mt-[20px] md:mt-[25px] lg:mt-[30px]">
                                    READ MORE
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Our Team Tab -->
            <div id="our-team" class="wwa-tab-content">
                <div class="flex flex-col items-center justify-center gap-6 md:gap-8">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                        <div v-for="member in OurTeamData"
                            class="card-border px-5 flex h-full w-full min-w-[360px] mx-auto flex-col items-center justify-start gap-4 md:gap-5 rounded-[30px] md:rounded-[35px] lg:rounded-[40px] px-[15px] md:px-[20px] lg:px-[5px] py-[30px] md:py-[35px] lg:py-[40px]">
                            <div class="w-full flex flex-col items-center justify-center gap-4 md:gap-5">
                                <div
                                    class="w-[80%] orange-underline mb-3 md:mb-4 lg:mb-5 pb-3 md:pb-4 lg:pb-5 flex items-center justify-center">
                                    <div
                                        class="gradient-border circle-background flex h-[90px] w-[90px] md:h-[100px] md:w-[100px] lg:h-[116px] lg:w-[116px] items-center justify-center rounded-full">
                                        <img :src="member.avatar" alt="mission"
                                            class="h-full w-full object-cover rounded-full" />
                                    </div>
                                </div>
                            </div>
                            <div class="flex flex-grow flex-col items-center justify-center">
                                <h3 class="text-[24px] md:text-[27px] lg:text-[30px] font-[800] text-white text-center">
                                    {{ member.name }}</h3>
                                <p class="text-[16px] md:text-[17px] lg:text-[18px] text-white text-center">{{
                                    member.title }}</p>
                                <button @click="openModal(member)"
                                    class="hover:cursor-pointer min-w-[200px] md:min-w-[250px] lg:min-w-[285px] w-fit h-12 md:h-14 lg:h-15 flex items-center justify-center text-white text-[16px] md:text-[18px] lg:text-[20px] font-[800] rounded-[20px] gradient-button-border mt-[20px] md:mt-[25px] lg:mt-[30px]">
                                    READ MORE
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Advisory Board Tab -->
            <div id="advisory-board" class="wwa-tab-content">
                <div class="flex flex-col items-center justify-center gap-6 md:gap-8">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                        <div v-for="member in AdvisoryBoardData"
                            class="card-border flex h-full w-full min-w-[360px] mx-auto flex-col items-center justify-start gap-4 md:gap-5 rounded-[30px] md:rounded-[35px] lg:rounded-[40px] px-[15px] md:px-[20px] lg:px-[5px] py-[30px] md:py-[35px] lg:py-[40px]">
                            <div class="w-full flex flex-col items-center justify-center gap-4 md:gap-5">
                                <div
                                    class="w-[80%] orange-underline mb-3 md:mb-4 lg:mb-5 pb-3 md:pb-4 lg:pb-5 flex items-center justify-center">
                                    <div
                                        class="gradient-border circle-background flex h-[90px] w-[90px] md:h-[100px] md:w-[100px] lg:h-[116px] lg:w-[116px] items-center justify-center rounded-full">
                                        <img :src="member.avatar" alt="mission"
                                            class="h-full w-full object-cover rounded-full" />
                                    </div>
                                </div>
                            </div>
                            <div class="flex flex-grow flex-col items-center justify-center">
                                <h3 class="text-[24px] md:text-[27px] lg:text-[30px] font-[800] text-white text-center">
                                    {{ member.name }}</h3>
                                <p class="text-[16px] md:text-[17px] lg:text-[18px] text-white text-center">{{
                                    member.title }}</p>
                                <button @click="openModal(member)"
                                    class="hover:cursor-pointer min-w-[200px] md:min-w-[250px] lg:min-w-[285px] w-fit h-12 md:h-14 lg:h-15 flex items-center justify-center text-white text-[16px] md:text-[18px] lg:text-[20px] font-[800] rounded-[20px] gradient-button-border mt-[20px] md:mt-[25px] lg:mt-[30px]">
                                    READ MORE
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- Modal -->
        <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-[#00000099] p-4"
            @click="closeModal">
            <div class="modal-content rounded-[15px] md:rounded-[20px] w-full max-w-[350px] md:max-w-[500px] lg:max-w-[800px] max-h-[90vh]"
                @click.stop>

                <!-- Modal Body -->
                <div
                    class="gradient-border flex w-full max-h-[90vh] px-[20px] md:px-[35px] lg:px-[50px] py-[20px] md:py-[26px] lg:py-[32px] relative bg-[#000000e6] rounded-[30px] md:rounded-[35px] lg:rounded-[40px]">
                    <button @click="closeModal"
                        class="hover:cursor-pointer text-white hover:text-[#ff7f00] transition-colors absolute top-3 right-3 md:top-4 md:right-4 lg:top-6 lg:right-6">
                        <svg class="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                    <div
                        class="flex-grow flex flex-col items-center justify-start gap-4 md:gap-5 lg:gap-6 px-[10px] md:px-[12px] lg:px-[15px] overflow-y-auto">

                        <!-- Member Info -->
                        <div
                            class="gradient-border circle-background rounded-full h-[90px] w-[90px] md:h-[100px] md:w-[100px] lg:h-[116px] lg:w-[116px]">
                            <img :src="selectedMember.avatar" alt="mission"
                                class="aspect-square w-full object-cover rounded-full" />
                        </div>
                        <h3
                            class="text-[20px] w-full md:text-[22px] lg:text-[24px] font-[600] text-white mt-2 md:mt-3 mb-2 text-center">
                            {{ selectedMember?.name }}</h3>
                        <p class="text-[16px] w-full md:text-[17px] lg:text-[18px] text-white mb-3 md:mb-4 text-center">
                            {{ selectedMember?.title }}</p>
                        <p
                            class="text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed text-white mb-4 md:mb-6 text-justify">
                            {{ selectedMember?.description }}</p>

                        <!-- Additional Info if available -->
                        <div v-if="selectedMember?.additionalInfo" class="space-y-3 md:space-y-4">
                            <div v-for="info in selectedMember.additionalInfo" :key="info.title"
                                class="bg-[#282421] rounded-[12px] md:rounded-[15px] p-4 md:p-6">
                                <h5
                                    class="text-[18px] md:text-[19px] lg:text-[20px] font-[800] text-white mb-3 md:mb-4">
                                    {{ info.title }}</h5>
                                <ul class="space-y-2">
                                    <li v-for="item in info.items" :key="item"
                                        class="flex items-start gap-3 text-white">
                                        <div class="w-2 h-2 bg-[#ff7f00] rounded-full mt-2 flex-shrink-0"></div>
                                        <span class="text-[14px] md:text-[15px] lg:text-[16px]">{{ item }}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

// Modal state
const isModalOpen = ref(false)
const selectedMember = ref<any>(null)

// Modal functions
const openModal = (member: any) => {
    selectedMember.value = member
    isModalOpen.value = true
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden'
}

const closeModal = () => {
    isModalOpen.value = false
    selectedMember.value = null
    // Restore body scroll
    document.body.style.overflow = 'auto'
}

const OurTeamData = [
    {
        avatar: "/carlosIvan-BZqueJny.png",
        name: "Carlos Iván Merino",
        title: "Executive Director",
        description: "Carlos Iván Merino is a dynamic government affairs professional and political strategist with over a decade of experience in public service and campaign management. Currently serving as a Government Representative at the New Jersey Department of Labor and Workforce Development, Carlos has consistently demonstrated his ability to drive impactful initiatives and foster community engagement. His career spans roles such as Strategic Communications Associate at the New Jersey Motor Vehicle Commission and Deputy Chief of Staff for Assemblyman Tim Eustace, where he honed his skills in legislative processes and constituent services. In the political arena, Carlos has been a key player in numerous campaigns. He coordinated the Latino outreach program for the Phil Murphy for Governor 2017 campaign in Bergen and Union Counties, demonstrating his ability to engage diverse communities effectively. His experience also includes serving as Latino Outreach Director for Eustace & Lagana for Assembly, Statewide Deputy Field Director for Barbara Buono's gubernatorial campaign, and Bergen County Field Director for the Victory 2012 campaign. Notably, in 2017, Carlos and his interns developed a paper that led to the creation of a Taskforce examining the incorporation of blockchain technology at state, county, and local levels of government, showcasing his innovative approach to public administration. As the founder and Managing Director of Merino Strategies, LLC, he leverages his expertise in multimedia communications to provide visual branding and positioning services for political campaigns and organizations. Carlos's unique blend of government experience, political acumen, and multimedia skills sets him apart in the field of public policy and political communications. His work on blockchain technology demonstrates his forward-thinking approach to government operations and technology integration."
    },
    {
        avatar: "/thomasG-DzYBnS6b.png",
        name: "Thomas Goslee",
        title: "Director of Development",
        description: "Thomas Goslee is a distinguished digital identity and blockchain technology specialist currently serving as ICT Compliance Officer at AOZ in Zurich, Switzerland. With over two decades of experience in technology and digital transformation, he has established himself as a pioneer in decentralized identity solutions and regulatory compliance. His expertise spans from teleradiology operations to blockchain-based digital identity systems. Most recently, Thomas has been instrumental in developing EU subnet-hosted, DAO-governed Digital Identity Wallets that align with GDPR compliance and eIDAS2 standards. His work focuses on creating interoperable Self-Sovereign Identity (SSI) solutions for the EU Digital Single Market. Prior to his current role, Thomas served as DLT Regulatory Licensing specialist at Canistore, where he worked on revolutionizing individual data privacy rights and content creator independence. His experience includes executive partnership at EU RadCard, where he developed self-sovereign, biometric photo ID smart cards for cross-border electronic identification. Thomas's career history includes significant contributions to healthcare technology, serving as Global Business Development Director at Patientory Stiftung in Switzerland's Crypto Valley, and as ME Teleradiology Sales Director at RIMED AG. His extensive experience in the GCC region includes over seven years of telehealth market analysis and implementation of digital health solutions across Saudi Arabia, UAE, and Qatar."
    },
    {
        avatar: "/angelaMarrrugo-B9W3wpli.png",
        name: "Angela Marrugo Moreno",
        title: "Director of Operations",
        description: "Angela Marrugo Moreno is a Labor Law Attorney and Human Resources professional based in Hackensack, New Jersey. With specialized certification in Labor Law and Industrial Relations from the prestigious Universidad Externado of Colombia, she brings a comprehensive understanding of employment law and workplace dynamics to her practice. Throughout her career, Angela has demonstrated excellence in developing and implementing strategic HR initiatives, including successful onboarding programs and talent acquisition strategies. Her experience spans multiple industries, where she has consistently improved team productivity and enhanced organizational effectiveness through her expertise in employment law and human resource management. A bilingual professional fluent in Spanish and English, Angela combines her legal acumen with strong leadership abilities and a commitment to fostering positive workplace environments. Her approach emphasizes practical solutions to complex employment matters, making her a valuable resource for organizations navigating today's dynamic labor landscape."
    },
    {
        avatar: "/sShah-CASgLfVr.png",
        name: "Sagar Shah",
        title: "Director of Technology",
        description: ""
    },
    {
        avatar: "/mariaPrato-C5AFgQwX.png",
        name: "Maria Prato",
        title: "Director of Communications and Marketing",
        description: "Born and raised in Stockton, CA, Maria Prato enlisted in the U.S. Air Force at 19 as an airborne communications specialist. After earning her degree in journalism and mass communication from the University of Oklahoma, graduating cum laude, she spent over a decade building her career as an award-winning print journalist, covering diverse beats across Oklahoma and Central Jersey. Thirteen years ago, she transitioned to the public sector, leading communications at municipal, county, and state levels, most recently serving as Digital Director for New Jersey’s Motor Vehicle Commission and as the Director of Communications for the Office of Homeland Security, which leads the region’s counterterrorism, counterintelligence and cybersecurity efforts. Now back in California where she can be closer to family and her partner, she’s embracing life as an empty nester and charting a new career path in the nonprofit sector, serving the unhoused as the public relations manager for Silicon Valley’s largest interim housing and support services provider."
    },
    {
        avatar: "/ichirohasegawa.jpeg",
        name: "Ichiro Hasegawa",
        title: "Blockchain Developer",
        description: "Ichiro Hasegawa is a seasoned blockchain engineer and Rust developer with deep expertise in decentralized protocols, smart contract development, and cross-chain asset integration. With a global track record spanning Japan, Southeast Asia, and Europe, Ichiro has led impactful projects across ecosystems like Internet Computer Protocol (ICP), Bitcoin, Ethereum, Cosmos, Solana, and more. Currently a core contributor at Oranjinals, he developed cutting-edge chain fusion systems to enable seamless conversion between Bitcoin, ERC20 tokens, and ckBTC/ckUSDT, helping pioneer cross-chain interoperability and decentralized prediction markets with secure identity layers. At Bridge23, Ichiro served as Blockchain Team Lead, where he engineered a sophisticated data infrastructure on the Juno blockchain and customized smart canisters to support real-time user tracking, automatic currency conversion via oracles, and NFT minting on Ethereum's Base network. He also integrated on-chain OCR and AI services, showcasing a unique blend of blockchain and machine learning capabilities. Throughout his career, Ichiro has consistently delivered innovative solutions at the protocol level, empowering decentralized applications with speed, security, and scalability. A graduate of Osaka University’s School of Computer Software Engineering, Ichiro is passionate about building the future of Web3 infrastructure and believes in bridging the gap between user experience and protocol-level engineering."
    },
];
const BoardOfDirectorsData = [
    {
        avatar: "/carlosIvan-BZqueJny.png",
        name: "Carlos Iván Merino",
        title: "Executive Director",
        description: "Carlos Iván Merino is a dynamic government affairs professional and political strategist with over a decade of experience in public service and campaign management. Currently serving as a Government Representative at the New Jersey Department of Labor and Workforce Development, Carlos has consistently demonstrated his ability to drive impactful initiatives and foster community engagement. His career spans roles such as Strategic Communications Associate at the New Jersey Motor Vehicle Commission and Deputy Chief of Staff for Assemblyman Tim Eustace, where he honed his skills in legislative processes and constituent services. In the political arena, Carlos has been a key player in numerous campaigns. He coordinated the Latino outreach program for the Phil Murphy for Governor 2017 campaign in Bergen and Union Counties, demonstrating his ability to engage diverse communities effectively. His experience also includes serving as Latino Outreach Director for Eustace & Lagana for Assembly, Statewide Deputy Field Director for Barbara Buono's gubernatorial campaign, and Bergen County Field Director for the Victory 2012 campaign. Notably, in 2017, Carlos and his interns developed a paper that led to the creation of a Taskforce examining the incorporation of blockchain technology at state, county, and local levels of government, showcasing his innovative approach to public administration. As the founder and Managing Director of Merino Strategies, LLC, he leverages his expertise in multimedia communications to provide visual branding and positioning services for political campaigns and organizations. Carlos's unique blend of government experience, political acumen, and multimedia skills sets him apart in the field of public policy and political communications. His work on blockchain technology demonstrates his forward-thinking approach to government operations and technology integration."
    },
    {
        avatar: "/angelaMarrrugo-B9W3wpli.png",
        name: "Angela Marrugo Moreno",
        title: "Director of Operations",
        description: "Angela Marrugo Moreno is a Labor Law Attorney and Human Resources professional based in Hackensack, New Jersey. With specialized certification in Labor Law and Industrial Relations from the prestigious Universidad Externado of Colombia, she brings a comprehensive understanding of employment law and workplace dynamics to her practice. Throughout her career, Angela has demonstrated excellence in developing and implementing strategic HR initiatives, including successful onboarding programs and talent acquisition strategies. Her experience spans multiple industries, where she has consistently improved team productivity and enhanced organizational effectiveness through her expertise in employment law and human resource management. A bilingual professional fluent in Spanish and English, Angela combines her legal acumen with strong leadership abilities and a commitment to fostering positive workplace environments. Her approach emphasizes practical solutions to complex employment matters, making her a valuable resource for organizations navigating today's dynamic labor landscape."
    },
    {
        avatar: "/sShah-CASgLfVr.png",
        name: "Sagar Shah",
        title: "",
        description: ""
    },
    {
        avatar: "/jermaineJ-0a0Rt9CP.png",
        name: "Jermaine James",
        title: "",
        description: "Jermaine James is a distinguished public servant, business owner, and community leader with over 25 years of experience in government and public affairs. His journey began as Chief of Staff to then-Councilman Cory Booker in 1998, where at just twenty-one years old, he demonstrated exceptional skill in legislative creation and city management. A graduate of Hampton University with a degree in Political Science and holding a master's degree in public administration from Rutgers-Newark, James has been recognized by U.S. Senators, Governors, and Mayors for his extraordinary commitment to public service. As CEO of MCJ Consultant Group LLC and co-owner and Chief of Operations at Superior Kings Insurance Group, James has established himself as a pioneer in the public sector space. His expertise spans government affairs, state and local legislation, and business relationships, while his commitment to excellence is setting new standards in client management and retention. Driven by a mission to provide resources to those less connected, he has become particularly well-known for inspiring young people to run for elected office and maintaining impeccable ethos in his political endeavors. Born and raised in Newark, NJ, which he proudly calls home today, James balances his professional achievements with his role as a dedicated father of four. His extensive career includes serving as Deputy Chief of Staff for then-Mayor Cory A. Booker, and his political speaking engagements have taken him across the country. Beyond his professional commitments, James is actively involved in mentoring and running political campaigns, while also enjoying time with his fiancé, traveling, and swimming."
    },
    {
        avatar: "/mariaPrato-C5AFgQwX.png",
        name: "Maria Prato",
        title: "",
        description: "Born and raised in Stockton, CA, Maria Prato enlisted in the U.S. Air Force at 19 as an airborne communications specialist. After earning her degree in journalism and mass communication from the University of Oklahoma, graduating cum laude, she spent over a decade building her career as an award-winning print journalist, covering diverse beats across Oklahoma and Central Jersey. Thirteen years ago, she transitioned to the public sector, leading communications at municipal, county, and state levels, most recently serving as Digital Director for New Jersey’s Motor Vehicle Commission and as the Director of Communications for the Office of Homeland Security, which leads the region’s counterterrorism, counterintelligence and cybersecurity efforts. Now back in California where she can be closer to family and her partner, she’s embracing life as an empty nester and charting a new career path in the nonprofit sector, serving the unhoused as the public relations manager for Silicon Valley’s largest interim housing and support services provider."
    },
    {
        avatar: "/jRoman-ZGyfy_D4.webp",
        name: "John Roman",
        title: "",
        description: "John Francis Roman is a Crisis Communications and Reputation Management specialist at Kessler PR Group and a former elected official who has dedicated over a decade of his career to public service and innovative financial investments. A native of Linden, New Jersey, John served three consecutive terms as City Council member from 2017 to 2025, earning recognition as one of the state's most effective constituent services representatives. His expertise in government budgets and commitment to public service led him through various roles in New Jersey government, including Director of Communications for a local township and aide to the Chairman of the Union County Commissioners. His political experience spans dozens of campaigns from local to congressional levels, starting his career in a state legislative office and becoming known as one of New Jersey's most dedicated political campaigners. John's commitment to public service is matched by his forward-thinking approach to finance and technology, having first invested in Bitcoin in 2011 and maintaining consistent cryptocurrency investments since 2017. John holds a bachelor's degree in political science from Kean University, where his senior thesis focused on the Federal Budget. He has earned various certificates from Rutgers Center for Government Services and has been consistently recognized on INSIDERNJ's TOP 100 Millennials in New Jersey list for seven consecutive years (2018-2024)."
    },
    {
        avatar: "/pIyamu-BqaNCqb4.webp",
        name: "Press Iyamu",
        title: "",
        description: "Press Iyamu is an IT Analyst at Exelon, where he leverages his expertise in machine learning, data analysis, and advanced technological solutions. With a diverse background spanning data science, geographic information systems, and robotics, he has established himself as a versatile technology professional. Currently serving on the Zoning Board of Hackensack, New Jersey, Press combines his technical acumen with civic engagement. His previous role as a Planning Board Member demonstrates his commitment to community development and urban planning. As a former Data Scientist at UPS, Press achieved significant operational improvements through advanced analytics, successfully developing Power BI dashboards that illustrated 30-50% time and cost savings. His innovative approach to weather mapping using K-means clustering and geo-pandas helped analyze data from over 63,000 weather stations, contributing to the reallocation of $1.5 million in technical resources. Press's academic experience includes roles at Fairleigh Dickinson University, where he served as both a 3D Manufacturing Lab Technologist and Robotics & Electronics Lab Assistant. These positions showcased his practical expertise in emerging technologies, from 3D printing to robotics systems maintenance and programming."
    },
    {
        avatar: "/deniseFernandes-0-GnkFvZ.png",
        name: "Denise Fernandes",
        title: "",
        description: "Denise Fernandes is the President of Women Economic Forum for New Jersey and a passionate community leader who has dedicated her career to advancing educational opportunities and multicultural engagement. Born and raised in Portugal, Denise serves as the Portugal Country Chair and is an Honorary Life Member of both the All Ladies League and Women Economic Forum. She is the co-founder of La Via al Éxito, a non-profit organization focused on education, and the founder of The Fernandes Initiative. Her commitment to public service spans over 15 years, during which she represented President Obama as Latino Outreach for New Jersey. She continues this legacy as an Obama Alumni and Obama Foundation Mentor. Currently, she serves as the Vice Chair of the Latino Engagement Committee at the New Jersey Performing Arts Center (NJPAC) and is a member of the Union County Interfaith as the Latino Outreach coordinator. Denise is a member of the White House Initiative on Advancing Educational Equity Excellence and Economic Opportunity for Hispanics under both President Obama and Biden administrations. She holds a BA in English, a Master's in Arts in American Literature, and received an honorary Doctorate degree in Governance and Leadership from United Graduate College and Seminary. She is multilingual, speaking, reading, and writing fluently in English, Spanish, French, Italian, and Portuguese."
    },
    {
        avatar: "/carlosPeralta-C3RJbBYk.png",
        name: "Carlos Peralta",
        title: "",
        description: "Carlos Peralta is a Financial Professional at World Financial Group Northeast and a dedicated community leader who has been serving his community since 1990, with a particular focus on supporting underserved populations. Born in Cuenca, Ecuador, Carlos is the founder and Chairperson of La Via al Éxito, a non-profit organization focused on education. He established this organization to provide resources and raise awareness for both parents and students in the community. As an entrepreneur, Carlos created Tu Apoyo Latino, an initiative that provides business and social resources for the community. He strongly believes that youth represents the future of society and that education is the key to success. Currently, Carlos serves as the Latino Co-Chair for NJPAC in Newark. His commitment to community service was notably recognized during President Obama's administration, where he served as New Jersey Youth Outreach coordinator for Organizing for Action (OFA)."
    }
];
const AdvisoryBoardData = [
    {
        avatar: "/timE-CRuOVoGW.png",
        name: "Dr. Tim Eustace",
        title: "",
        description: "The Honorable Timothy James Eustace served as a distinguished member of the New Jersey General Assembly, representing the 38th Legislative District from 2012 to 2018. A licensed chiropractor and accomplished public servant, Assemblyman Eustace earned his Bachelor of Science in Psychology from Ramapo College and his Doctorate from Pennsylvania College of Chiropractic. His dedication to community service included leadership roles as President of the Maywood Chamber of Commerce and the local Rotary Club, demonstrating his commitment to business advancement and community development. Prior to his service in the state legislature, Assemblyman Eustace established a strong foundation in local governance, serving as Mayor of Maywood (2008-2012), Borough Council President (2005-2008), and Council Member (1995-1997, 2001-2008). During his tenure in the New Jersey General Assembly, he distinguished himself through his environmental advocacy and public policy initiatives, serving as Vice-Chair of the Regulatory Oversight Committee. His legislative accomplishments included receiving the highest rating on Clean Water Action's environmental scorecard, underscoring his dedication to environmental stewardship and public health. Assemblyman Eustace's public service career exemplifies the intersection of professional excellence and civic leadership. His work on various legislative committees, including Health and Senior Services and State and Local Government, highlighted his broad policy expertise and commitment to effective governance. His achievements in both the private and public sectors demonstrate the positive impact of business leadership in public policy development, reflecting the core mission of professional associations and chambers of commerce nationwide."
    },
    {
        avatar: "/anthonyHowell-DGvNtYMl.png",
        name: "Anthony Howell",
        title: "",
        description: "Anthony Howell is an accomplished executive and thought leader who has made significant contributions to the digital asset, blockchain, and regulatory sectors. As the Overseas Representative for the Government of Bermuda and Director of their Washington DC Office, he promotes Bermuda as a premier financial hub and tourist destination while driving business development and securing high-level investments. His role involves cultivating key relationships with political and business leaders, representing Bermuda's interests in high-profile forums, and ensuring compliance with evolving regulatory environments. In addition to his governmental role, Howell serves as Founder & CEO of Aries Ascending Consultancy Group, where he provides expert guidance on global economic strategies and regulatory compliance across various industries. His influence extends to several prominent blockchain organizations, including his position as Director of Government Affairs and Co-Chair of the International Committee at the Digital Asset Regulatory Authority (DARA). He also holds board positions with the Maryland Blockchain Association and actively participates in numerous blockchain and technology commissions, where he works to shape policy and regulatory frameworks for the industry. With an impressive academic background that includes an MBA, two LLM degrees, an LLB in Law, two Masters in History, and specialized training in climate change, renewable energy, and fintech, Howell regularly shares his expertise at international conferences and panels. His work in drafting law reform proposals as a member of the BDA Technology Legal & Regulatory Sub-Committee in Bermuda, combined with his extensive speaking engagements on topics ranging from blockchain legalities to Web3 governance, positions him as a forward-thinking leader at the intersection of technology, law, and global economic policy."
    },
    {
        avatar: "/rc1-Dkk5qL2M.png",
        name: "Ricardo Capuz",
        title: "",
        description: ""
    }
]

onMounted(() => {
    const tabButtons = document.querySelectorAll('.wwa-tab-button')
    const tabContents = document.querySelectorAll('.wwa-tab-content')

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab')

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('orange-underline'))
            tabContents.forEach(content => content.classList.remove('active'))

            // Add underline class to clicked button
            button.classList.add('orange-underline')

            // Show corresponding content
            if (targetTab === 'board-of-directors') {
                document.getElementById('board-of-directors')?.classList.add('active')
            } else if (targetTab === 'our-team') {
                document.getElementById('our-team')?.classList.add('active')
            } else if (targetTab === 'advisory-board') {
                document.getElementById('advisory-board')?.classList.add('active')
            }
        })
    })

    // Add keyboard event listener for ESC key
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
    width: 50%;
    height: 5px;
    background: linear-gradient(to right,
            transparent 0%,
            #ff7f0088 30%,
            #ff7f0088 50%,
            #ff7f0088 70%,
            transparent 100%);
    border-radius: 1px;
}

.wwa-tab-content {
    display: none;
    animation: fadeIn 0.3s ease-in-out;
}

.wwa-tab-content.active {
    display: block;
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

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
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
</style>