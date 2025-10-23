<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isAboutDropdownOpen = ref(false)
const isWhoWeAreDropdownOpen = ref(false)
const isMobileMenuOpen = ref(false)
let closeTimeout: ReturnType<typeof setTimeout> | null = null
let whoWeAreCloseTimeout: ReturnType<typeof setTimeout> | null = null

const toggleAboutDropdown = () => {
  isAboutDropdownOpen.value = !isAboutDropdownOpen.value
  // Clear any pending close timeout when manually toggling
  if (closeTimeout) {
    clearTimeout(closeTimeout)
    closeTimeout = null
  }
}

const closeAboutDropdown = () => {
  isAboutDropdownOpen.value = false
}

const scheduleClose = () => {
  // Add a small delay before closing to prevent flickering
  closeTimeout = setTimeout(() => {
    isAboutDropdownOpen.value = false
    closeTimeout = null
  }, 150)
}

const cancelClose = () => {
  if (closeTimeout) {
    clearTimeout(closeTimeout)
    closeTimeout = null
  }
}

const toggleWhoWeAreDropdown = () => {
  isWhoWeAreDropdownOpen.value = !isWhoWeAreDropdownOpen.value
  // Clear any pending close timeout when manually toggling
  if (whoWeAreCloseTimeout) {
    clearTimeout(whoWeAreCloseTimeout)
    whoWeAreCloseTimeout = null
  }
}

const closeWhoWeAreDropdown = () => {
  isWhoWeAreDropdownOpen.value = false
}

const scheduleWhoWeAreClose = () => {
  // Add a small delay before closing to prevent flickering
  whoWeAreCloseTimeout = setTimeout(() => {
    isWhoWeAreDropdownOpen.value = false
    whoWeAreCloseTimeout = null
  }, 150)
}

const cancelWhoWeAreClose = () => {
  if (whoWeAreCloseTimeout) {
    clearTimeout(whoWeAreCloseTimeout)
    whoWeAreCloseTimeout = null
  }
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  // Close about dropdown and who we are dropdown when opening mobile menu
  if (isMobileMenuOpen.value) {
    isAboutDropdownOpen.value = false
    isWhoWeAreDropdownOpen.value = false
  }
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const smoothScrollTo = (targetId: string) => {
  const element = document.querySelector(targetId)
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
  // Close mobile menu and dropdowns after navigation
  closeMobileMenu()
  closeAboutDropdown()
  closeWhoWeAreDropdown()
}

// Click outside handler
const handleClickOutside = (event: Event) => {
  const target = event.target as HTMLElement
  const header = document.querySelector('header')
  
  if (header && !header.contains(target)) {
    closeMobileMenu()
    closeAboutDropdown()
    closeWhoWeAreDropdown()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

const handleTabClick = (target: string) => {
  console.log(target);
  smoothScrollTo('#who-we-are');
  
  // Wait for scroll to complete, then activate the tab
  setTimeout(() => {
    const tabButtons = document.querySelectorAll('.wwa-tab-button')
    const tabContents = document.querySelectorAll('.wwa-tab-content')

    // Remove active class from all buttons and contents
    tabButtons.forEach(btn => btn.classList.remove('orange-underline'))
    tabContents.forEach(content => content.classList.remove('active'))

    // Find and activate the target tab button
    const targetButton = document.querySelector(`[data-tab="${target}"]`) as HTMLElement
    if (targetButton) {
      targetButton.classList.add('orange-underline')
    }

    // Show corresponding content
    const targetContent = document.getElementById(target)
    if (targetContent) {
      targetContent.classList.add('active')
    }
  }, 500) // Wait for smooth scroll to complete
}
</script>

<template>
  <header class="font-roboto bg-[#282421] w-full sticky top-0 z-50" @click.stop>
    <div class="max-w-[1320px] mx-auto px-4 md:px-8 lg:px-12">
      <!-- Desktop Header -->
      <div class="hidden lg:flex items-center justify-between">
        <a href="#home" @click="(e) => { e.preventDefault(); smoothScrollTo('#home'); }" class="hover:cursor-pointer">
        <img src="/logo.svg" alt="NJITA Logo" class="h-full" />
        </a>
        <!-- Desktop Navigation -->
        <div class="flex items-center justify-between gap-8 lg:gap-16 text-[18px] text-white">
          <div class="relative" @mouseleave="scheduleClose" @mouseenter="cancelClose">
            <a 
              @mouseenter="isAboutDropdownOpen = true; cancelClose()"
              class="hover:cursor-pointer p-[10px] hover:bg-[#2C2825] rounded-[10px] flex items-center gap-1"
            >
              About Us
            </a>
            
            <!-- Desktop Dropdown Menu -->
            <Transition
              name="dropdown"
              enter-active-class="transition-all duration-300 ease-out"
              leave-active-class="transition-all duration-200 ease-in"
              enter-from-class="opacity-0 transform -translate-y-2 scale-95"
              enter-to-class="opacity-100 transform translate-y-0 scale-100"
              leave-from-class="opacity-100 transform translate-y-0 scale-100"
              leave-to-class="opacity-0 transform -translate-y-2 scale-95"
            >
              <div 
                v-if="isAboutDropdownOpen"
                class="absolute top-full left-0 w-64 bg-[#282421] rounded-[20px] shadow-lg z-50 mt-2"
              >
                <div class="gradient-button-border rounded-[20px] flex flex-col items-center justify-center gap-[10px]">
                  <a 
                    href="#mission-and-vision" 
                    @click="(e) => { e.preventDefault(); closeAboutDropdown(); smoothScrollTo('#mission-and-vision'); }"
                    class="block rounded-[20px] py-[10px] w-full text-center text-white hover:bg-[#2C2825] hover:text-[#ff7f00] transition-colors duration-200"
                  >
                    Mission & Vision
                  </a>
                  <a 
                    href="#initiatives" 
                    @click="(e) => { e.preventDefault(); closeAboutDropdown(); smoothScrollTo('#initiatives'); }"
                    class="block rounded-[20px] py-[10px] w-full text-center text-white hover:bg-[#2C2825] hover:text-[#ff7f00] transition-colors duration-200"
                  >
                    Initiatives
                  </a>
                  <a 
                    href="#membership" 
                    @click="(e) => { e.preventDefault(); closeAboutDropdown(); smoothScrollTo('#membership'); }"
                    class="block rounded-[20px] py-[10px] w-full text-center text-white hover:bg-[#2C2825] hover:text-[#ff7f00] transition-colors duration-200"
                  >
                    Membership
                  </a>
                  <a 
                    href="#contact" 
                    @click="(e) => { e.preventDefault(); closeAboutDropdown(); smoothScrollTo('#contact'); }"
                    class="block rounded-[20px] py-[10px] w-full text-center text-white hover:bg-[#2C2825] hover:text-[#ff7f00] transition-colors duration-200"
                  >
                    Contact us
                  </a>
                  <a 
                    href="#faqs" 
                    @click="(e) => { e.preventDefault(); closeAboutDropdown(); smoothScrollTo('#faqs'); }"
                    class="block rounded-[20px] py-[10px] w-full text-center text-white hover:bg-[#2C2825] hover:text-[#ff7f00] transition-colors duration-200"
                  >
                    FAQs
                  </a>
                </div>
              </div>
            </Transition>
          </div>
          
          <a href="#build-on-chain" @click="(e) => { e.preventDefault(); smoothScrollTo('#build-on-chain'); }" class="hover:cursor-pointer p-[10px] hover:bg-[#2C2825] rounded-[10px]">Build On-Chain</a>
          
          <div class="relative" @mouseleave="scheduleWhoWeAreClose" @mouseenter="cancelWhoWeAreClose">
            <a 
              @mouseenter="isWhoWeAreDropdownOpen = true; cancelWhoWeAreClose()"
              class="hover:cursor-pointer p-[10px] hover:bg-[#2C2825] rounded-[10px] flex items-center gap-1"
            >
              Who We Are
            </a>
            
            <!-- Desktop WHO WE ARE Dropdown Menu -->
            <Transition
              name="dropdown"
              enter-active-class="transition-all duration-300 ease-out"
              leave-active-class="transition-all duration-200 ease-in"
              enter-from-class="opacity-0 transform -translate-y-2 scale-95"
              enter-to-class="opacity-100 transform translate-y-0 scale-100"
              leave-from-class="opacity-100 transform translate-y-0 scale-100"
              leave-to-class="opacity-0 transform -translate-y-2 scale-95"
            >
              <div 
                v-if="isWhoWeAreDropdownOpen"
                class="absolute top-full left-0 w-64 bg-[#282421] rounded-[20px] shadow-lg z-50 mt-2"
              >
                <div class="gradient-button-border rounded-[20px] flex flex-col items-center justify-center gap-[10px]">
                  <a 
                    href="#who-we-are" 
                    @click="(e) => { e.preventDefault(); closeWhoWeAreDropdown(); handleTabClick('board-of-directors'); }"
                    class="block rounded-[20px] py-[10px] w-full text-center text-white hover:bg-[#2C2825] hover:text-[#ff7f00] transition-colors duration-200"
                  >
                    Board of Directors
                  </a>
                  <a 
                    href="#who-we-are" 
                    @click="(e) => { e.preventDefault(); closeWhoWeAreDropdown(); handleTabClick('our-team'); }"
                    class="block rounded-[20px] py-[10px] w-full text-center text-white hover:bg-[#2C2825] hover:text-[#ff7f00] transition-colors duration-200"
                  >
                    Our Team
                  </a>
                  <a 
                    href="#who-we-are" 
                    @click="(e) => { e.preventDefault(); closeWhoWeAreDropdown(); handleTabClick('advisory-board'); }"
                    class="block rounded-[20px] py-[10px] w-full text-center text-white hover:bg-[#2C2825] hover:text-[#ff7f00] transition-colors duration-200"
                  >
                    Members
                  </a>
                </div>
              </div>
            </Transition>
          </div>
          
          <a href="#get-involved" @click="(e) => { e.preventDefault(); smoothScrollTo('#news'); }" class="hover:cursor-pointer p-[10px] hover:bg-[#2C2825] rounded-[10px]">Get Involved</a>
          <a href="#nuance" @click="(e) => { e.preventDefault(); smoothScrollTo('#nuance'); }" class="hover:cursor-pointer p-[10px] hover:bg-[#2C2825] rounded-[10px]">News</a>
          <a href="#support" @click="(e) => { e.preventDefault(); smoothScrollTo('#support'); }" class="hover:cursor-pointer p-[10px] hover:bg-[#2C2825] rounded-[10px]">Nodate</a>
        </div>
      </div>

      <!-- Mobile Header -->
      <div class="lg:hidden flex items-center justify-between py-1 px-4">
        <a href="#home" @click="(e) => { e.preventDefault(); smoothScrollTo('#home'); }" class="hover:cursor-pointer">
          <img src="/logo.svg" alt="NJITA Logo" class="h-18" />
        </a>
        
        <div class="flex items-center gap-2 md:gap-3">
          
          <!-- Mobile Menu Toggle Button -->
          <button
            @click="toggleMobileMenu"
            class="hover:cursor-pointer p-2 hover:bg-[#2C2825] rounded-[10px] transition-colors duration-200"
            :class="{ 'bg-[#2C2825]': isMobileMenuOpen }"
          >
            <svg 
              class="w-5 h-5 md:w-6 md:h-6 text-white transition-transform duration-200"
              :class="{ 'rotate-90': isMobileMenuOpen }"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                v-if="!isMobileMenuOpen"
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path 
                v-else
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition
        name="mobile-menu"
        enter-active-class="transition-all duration-300 ease-out"
        leave-active-class="transition-all duration-200 ease-in"
        enter-from-class="opacity-0 transform -translate-y-4"
        enter-to-class="opacity-100 transform translate-y-0"
        leave-from-class="opacity-100 transform translate-y-0"
        leave-to-class="opacity-0 transform -translate-y-4"
      >
        <div 
          v-if="isMobileMenuOpen"
          class="lg:hidden bg-[#282421] border-t border-[#2C2825] py-4 max-h-[80vh] overflow-y-auto"
          @click.stop
        >
          <div class="flex flex-col gap-1 px-4">
            <!-- About Section -->
            <div>
              <button
                @click="toggleAboutDropdown"
                class="w-full text-left p-3 hover:bg-[#2C2825] rounded-[10px] flex items-center justify-between text-white"
              >
                <span class="text-[16px] font-[600]">About Us</span>
                <svg 
                  class="w-4 h-4 transition-transform duration-200"
                  :class="{ 'rotate-180': isAboutDropdownOpen }"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              
              <!-- Mobile About Dropdown -->
              <Transition
                name="mobile-dropdown"
                enter-active-class="transition-all duration-200 ease-out"
                leave-active-class="transition-all duration-150 ease-in"
                enter-from-class="opacity-0 max-h-0"
                enter-to-class="opacity-100 max-h-96"
                leave-from-class="opacity-100 max-h-96"
                leave-to-class="opacity-0 max-h-0"
              >
                <div v-if="isAboutDropdownOpen" class="ml-4 mt-2 space-y-1">
                  <a 
                    href="#mission-and-vision" 
                    @click="(e) => { e.preventDefault(); closeAboutDropdown(); smoothScrollTo('#mission-and-vision'); }"
                    class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
                  >
                    Mission & Vision
                  </a>
                  <a 
                    href="#initiatives" 
                    @click="(e) => { e.preventDefault(); closeAboutDropdown(); smoothScrollTo('#initiatives'); }"
                    class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
                  >
                    Initiatives
                  </a>
                  <a 
                    href="#membership" 
                    @click="(e) => { e.preventDefault(); closeAboutDropdown(); smoothScrollTo('#membership'); }"
                    class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
                  >
                    Membership
                  </a>
                  <a 
                    href="#contact" 
                    @click="(e) => { e.preventDefault(); closeAboutDropdown(); smoothScrollTo('#contact'); }"
                    class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
                  >
                    Contact us
                  </a>
                  <a 
                    href="#faqs" 
                    @click="(e) => { e.preventDefault(); closeAboutDropdown(); smoothScrollTo('#faqs'); }"
                    class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
                  >
                    FAQs
                  </a>
                </div>
              </Transition>
            </div>

            <!-- Who We Are Section -->
            <div>
              <button
                @click="toggleWhoWeAreDropdown"
                class="w-full text-left p-3 hover:bg-[#2C2825] rounded-[10px] flex items-center justify-between text-white"
              >
                <span class="text-[16px] font-[600]">Who We Are</span>
                <svg 
                  class="w-4 h-4 transition-transform duration-200"
                  :class="{ 'rotate-180': isWhoWeAreDropdownOpen }"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              
              <!-- Mobile Who We Are Dropdown -->
              <Transition
                name="mobile-dropdown"
                enter-active-class="transition-all duration-200 ease-out"
                leave-active-class="transition-all duration-150 ease-in"
                enter-from-class="opacity-0 max-h-0"
                enter-to-class="opacity-100 max-h-96"
                leave-from-class="opacity-100 max-h-96"
                leave-to-class="opacity-0 max-h-0"
              >
                <div v-if="isWhoWeAreDropdownOpen" class="ml-4 mt-2 space-y-1">
                  <a 
                    href="#who-we-are" 
                    @click="(e) => { e.preventDefault(); closeWhoWeAreDropdown(); handleTabClick('board-of-directors'); }"
                    class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
                  >
                    Board of Directors
                  </a>
                  <a 
                    href="#who-we-are" 
                    @click="(e) => { e.preventDefault(); closeWhoWeAreDropdown(); handleTabClick('our-team'); }"
                    class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
                  >
                    Our Team
                  </a>
                  <a 
                    href="#who-we-are" 
                    @click="(e) => { e.preventDefault(); closeWhoWeAreDropdown(); handleTabClick('advisory-board'); }"
                    class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
                  >
                    Advisory Board
                  </a>
                </div>
              </Transition>
            </div>

            <!-- Other Navigation Links -->
            <a 
              href="#build-on-chain" 
              @click="(e) => { e.preventDefault(); smoothScrollTo('#build-on-chain'); }" 
              class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
            >
              Build On-Chain
            </a>
            <a 
              href="#get-involved" 
              @click="(e) => { e.preventDefault(); smoothScrollTo('#news'); }" 
              class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
            >
              Get Involved
            </a>
            <a 
              href="#nuance" 
              @click="(e) => { e.preventDefault(); smoothScrollTo('#nuance'); }" 
              class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
            >
              News
            </a>
            <a 
              href="#support" 
              @click="(e) => { e.preventDefault(); smoothScrollTo('#support'); }" 
              class="block p-3 text-white hover:bg-[#2C2825] hover:text-[#ff7f00] rounded-[10px] transition-colors duration-200"
            >
              Donate
            </a>
          </div>
        </div>
      </Transition>
    </div>
  </header>
</template>

<style scoped>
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

/* Desktop dropdown animations */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.3s ease;
}

.dropdown-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Mobile menu animations */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Mobile dropdown animations */
.mobile-dropdown-enter-active,
.mobile-dropdown-leave-active {
  transition: all 0.2s ease;
}

.mobile-dropdown-enter-from {
  opacity: 0;
  max-height: 0;
}

.mobile-dropdown-leave-to {
  opacity: 0;
  max-height: 0;
}

/* Ensure dropdown appears above other content */
.relative {
  z-index: 50;
}

/* Smooth transitions for hover effects */
a, button {
  transition: all 0.2s ease;
}

/* Custom scrollbar for dropdown if needed */
.dropdown-menu::-webkit-scrollbar {
  width: 4px;
}

.dropdown-menu::-webkit-scrollbar-track {
  background: #2C2825;
}

.dropdown-menu::-webkit-scrollbar-thumb {
  background: #ff7f00;
  border-radius: 2px;
}

.dropdown-menu::-webkit-scrollbar-thumb:hover {
  background: #ff9500;
}
</style>