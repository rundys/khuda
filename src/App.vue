<script setup>
import { ref } from 'vue';

// Import local assets
import blackHorseMascot from './assets/black_horse_mascot.png';
import galleryStallion from './assets/gallery_stallion.png';
import galleryRanch from './assets/gallery_ranch.png';
import galleryPortrait from './assets/gallery_portrait.png';

// Premium Theme Accent Controller ('gold' or 'emerald')
const currentAccent = ref('gold');

const setAccent = (accent) => {
  currentAccent.value = accent;
};

// Features data
const features = ref([
  {
    title: 'Keturunan Unggul (Elite Breed)',
    icon: 'pi pi-star-fill',
    desc: 'Akses ke genetika kuda hitam berlisensi premium dengan silsilah murni (purebred) berprestasi internasional.'
  },
  {
    title: 'Fasilitas Paddock Bintang Lima',
    icon: 'pi pi-shield',
    desc: 'Ranch luas berumput organik, sistem keamanan digital 24 jam, serta perawatan dokter spesialis berkuda.'
  },
  {
    title: 'Komunitas Elite (Elite Circle)',
    icon: 'pi pi-heart-fill',
    desc: 'Hubungkan diri Anda dengan para bangsawan berkuda, atlet profesional, dan jaringan bisnis eksklusif.'
  }
]);

// Gallery Images
const galleryImages = ref([
  {
    src: galleryStallion,
    title: 'Keleluasaan & Kekuatan Stallion',
    subtitle: 'Stallion hitam tangguh berlari bebas di padang rumput premium kami.'
  },
  {
    src: galleryRanch,
    title: 'Fasilitas Paddock Bintang Lima',
    subtitle: 'Ranch eksklusif dengan perawatan berkuda kelas dunia dan pengawasan medis 24/7.'
  },
  {
    src: galleryPortrait,
    title: 'Kemurnian Genetika Terakreditasi',
    subtitle: 'Close-up keanggunan keturunan kuda hitam berprestasi internasional.'
  }
]);

// Carousel responsive breakpoints
const responsiveOptions = ref([
  {
    breakpoint: '1200px',
    numVisible: 3,
    numScroll: 1
  },
  {
    breakpoint: '992px',
    numVisible: 2,
    numScroll: 1
  },
  {
    breakpoint: '640px',
    numVisible: 1,
    numScroll: 1
  }
]);

// Testimonials data
const testimonials = ref([
  {
    name: 'Radian Wijaya',
    role: 'Pemilik Ranch & Kolektor',
    text: 'Cavallo Elite memberikan transparansi penuh dan akses luar biasa ke kuda-kuda hitam berlisensi terbaik. Layanan mereka sangat luar biasa mewah!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    name: 'Sarah Kurnia',
    role: 'Atlet Equestrian Nasional',
    text: 'Fasilitas pelatihan di Cavallo benar-benar kelas dunia. Paddock luas berumput organik dan tim medis yang sigap menjaga stamina kuda saya tetap prima.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    name: 'Dr. Adrian Siregar',
    role: 'Pecinta Kuda & Pengusaha',
    text: 'Bergabung dengan komunitas elite Cavallo membuka jaringan eksklusif sesama pecinta kuda. Acara gathering tahunan mereka selalu spektakuler.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80'
  }
]);

// Newsletter Interactive State
const emailInput = ref('');
const newsletterSubmitted = ref(false);

const handleNewsletter = () => {
  if (emailInput.value) {
    newsletterSubmitted.value = true;
    setTimeout(() => {
      newsletterSubmitted.value = false;
      emailInput.value = '';
    }, 4000);
  }
};

// Smooth scroll helper
const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>

<template>
  <div class="min-h-screen bg-[#fbfbf9] text-charcoal-900 flex flex-col selection:bg-gold-500 selection:text-white">
    
    <!-- HEADER & NAVBAR -->
    <header class="sticky top-0 z-50 glass-panel border-b border-gold-500/10 px-4 md:px-8 py-4 transition-all">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        
        <!-- Logo -->
        <div class="flex items-center gap-3 cursor-pointer group" @click="scrollToSection('hero')">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr flex items-center justify-center transition-all duration-300"
               :class="currentAccent === 'gold' ? 'from-gold-500 to-yellow-400 shadow-lg shadow-gold-500/20' : 'from-emerald-500 to-teal-400 shadow-lg shadow-emerald-500/20'">
            <i class="pi pi-bolt text-white font-bold text-xl transition-transform group-hover:rotate-12"></i>
          </div>
          <div>
            <span class="font-bold text-lg md:text-xl tracking-wider text-charcoal-900 block">CAVALLO</span>
            <span class="text-[10px] tracking-[0.25em] uppercase -mt-1 block font-bold"
                  :class="currentAccent === 'gold' ? 'text-gold-600' : 'text-emerald-600'">ELITE CLUB</span>
          </div>
        </div>

        <!-- Desktop Navigation Links -->
        <nav class="hidden md:flex items-center gap-8 text-sm font-semibold text-charcoal-700">
          <a @click.prevent="scrollToSection('hero')" href="#" class="hover:text-charcoal-950 transition-colors">Utama</a>
          <a @click.prevent="scrollToSection('features')" href="#" class="hover:text-charcoal-950 transition-colors">Keunggulan</a>
          <a @click.prevent="scrollToSection('gallery')" href="#" class="hover:text-charcoal-950 transition-colors">Galeri</a>
          <a @click.prevent="scrollToSection('testimonials')" href="#" class="hover:text-charcoal-950 transition-colors">Testimoni</a>
        </nav>

        <!-- Theme Switcher & CTA -->
        <div class="flex items-center gap-4">
          
          <!-- Interactive Accent Switcher -->
          <div class="flex items-center bg-gray-100/80 border border-gray-200 rounded-full p-1 gap-1">
            <button @click="setAccent('gold')" 
                    class="w-7 h-7 rounded-full flex items-center justify-center transition-all text-xs font-bold"
                    :class="currentAccent === 'gold' ? 'bg-gold-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-900'">
              Au
            </button>
            <button @click="setAccent('emerald')" 
                    class="w-7 h-7 rounded-full flex items-center justify-center transition-all text-xs font-bold"
                    :class="currentAccent === 'emerald' ? 'bg-emerald-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-900'">
              Em
            </button>
          </div>

          <!-- PrimeVue Button in Header -->
          <p-button @click="scrollToSection('newsletter')" 
                    label="Gabung Club" 
                    icon="pi pi-user-plus" 
                    class="!hidden sm:!inline-flex border-none font-bold px-5 py-2.5 rounded-full transition-all duration-300 text-xs tracking-wider uppercase text-white shadow-md"
                    :class="currentAccent === 'gold' ? 'bg-gold-500 hover:bg-gold-600 hover:shadow-lg hover:shadow-gold-500/25' : 'bg-emerald-500 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/25'" />
        </div>
      </div>
    </header>

    <!-- HERO SECTION -->
    <section id="hero" class="relative pt-8 pb-20 md:py-28 px-4 md:px-8 overflow-hidden flex-grow flex items-center bg-gradient-to-b from-[#faf9f6] to-[#fbfbf9]">
      
      <!-- Abstract Ambient Light Background -->
      <div class="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full blur-[100px] md:blur-[150px] opacity-15 pointer-events-none -z-10 transition-all duration-700"
           :class="currentAccent === 'gold' ? 'bg-gradient-to-tr from-gold-400 to-yellow-200' : 'bg-gradient-to-tr from-emerald-400 to-teal-200'"></div>
      
      <div class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
        
        <!-- Left Side: Text and CTA Buttons -->
        <div class="lg:col-span-7 text-center lg:text-left space-y-6 md:space-y-8">
          
          <!-- Small Premium Tag -->
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gold-500/15 shadow-sm text-xs font-semibold uppercase tracking-widest">
            <span class="inline-block w-2 h-2 rounded-full animate-ping"
                  :class="currentAccent === 'gold' ? 'bg-gold-500' : 'bg-emerald-500'"></span>
            <span class="font-bold" :class="currentAccent === 'gold' ? 'text-gold-600' : 'text-emerald-600'">
              {{ currentAccent === 'gold' ? 'Royal Gold' : 'Emerald Elite' }} Edition
            </span>
            <span class="text-gray-400">| Premium Ranch</span>
          </div>

          <!-- Hero Main Title (H1) -->
          <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-charcoal-900 leading-[1.1] md:leading-[1.15]">
            Dunia Kuda Mewah: Elevasi Gairah & 
            <span class="bg-gradient-to-r bg-clip-text text-transparent transition-all duration-500 font-extrabold block mt-2"
                  :class="currentAccent === 'gold' ? 'from-gold-600 via-yellow-600 to-gold-700' : 'from-emerald-600 via-teal-600 to-emerald-700'">
              Keindahan Kuda Premium
            </span>
          </h1>

          <!-- Hero Subtitle -->
          <p class="text-base sm:text-lg md:text-xl text-charcoal-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            Selamat datang di Cavallo Elite, platform terdepan bagi para kolektor, atlet, dan pecinta berkuda. Temukan bibit keturunan murni berprestasi dunia dan fasilitas ranch kelas satu.
          </p>

          <!-- Action Buttons CTA (using <p-button>) -->
          <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <p-button @click="scrollToSection('features')" 
                      label="Mulai Jelajah" 
                      icon="pi pi-compass" 
                      class="w-full sm:w-auto border-none font-bold px-8 py-4 rounded-xl transition-all duration-300 text-white shadow-md cursor-pointer"
                      :class="currentAccent === 'gold' ? 'bg-gold-500 hover:bg-gold-600 hover:shadow-xl hover:shadow-gold-500/25' : 'bg-emerald-500 hover:bg-emerald-600 hover:shadow-xl hover:shadow-emerald-500/25'" />
            
            <p-button @click="scrollToSection('gallery')" 
                      label="Pelajari Lebih Lanjut" 
                      icon="pi pi-images" 
                      class="w-full sm:w-auto bg-white border font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-sm cursor-pointer"
                      :class="currentAccent === 'gold' ? 'border-gold-500/30 text-gold-600 hover:bg-gold-50/30 hover:border-gold-500' : 'border-emerald-500/30 text-emerald-600 hover:bg-emerald-50/30 hover:border-emerald-500'" />
          </div>

          <!-- Subtle Trust Badge -->
          <div class="pt-6 border-t border-gray-200/60 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-charcoal-500 font-medium">
            <div class="flex items-center gap-2">
              <i class="pi pi-check" :class="currentAccent === 'gold' ? 'text-gold-500' : 'text-emerald-500'"></i>
              <span>100% Kuda Terakreditasi</span>
            </div>
            <div class="flex items-center gap-2">
              <i class="pi pi-check" :class="currentAccent === 'gold' ? 'text-gold-500' : 'text-emerald-500'"></i>
              <span>Perawatan Medis Standar FEI</span>
            </div>
          </div>
        </div>

        <!-- Right Side: Large Mascot with Elegant UI Background Frame -->
        <div class="lg:col-span-5 flex justify-center items-center relative mt-12 lg:mt-0">
          
          <!-- Soft glowing radial background behind the frame -->
          <div class="absolute w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] rounded-full blur-[80px] opacity-20 transition-all duration-700 animate-pulse-slow -z-10"
               :class="currentAccent === 'gold' ? 'bg-gold-300' : 'bg-emerald-300'"></div>
          
          <!-- Solid decorative circular pattern -->
          <div class="absolute w-[240px] sm:w-[350px] h-[240px] sm:h-[350px] rounded-full border border-dashed transition-all duration-700 -z-10 animate-[spin_60s_linear_infinite]"
               :class="currentAccent === 'gold' ? 'border-gold-500/20' : 'border-emerald-500/20'"></div>

          <!-- Premium UI Background Frame Panel -->
          <div class="relative w-[300px] sm:w-[380px] h-[380px] sm:h-[460px] bg-gradient-to-b from-white/95 to-white/60 border rounded-[32px] shadow-2xl p-5 flex flex-col justify-between overflow-hidden"
               :class="currentAccent === 'gold' ? 'border-gold-500/25' : 'border-emerald-500/25'">
            
            <!-- Background Grid Pattern for UI Aesthetics -->
            <div class="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none -z-10"></div>
            
            <!-- Arched soft glow shape inside frame -->
            <div class="absolute bottom-0 inset-x-0 h-3/4 bg-gradient-to-t from-gray-50 to-transparent -z-10 rounded-b-[30px]"></div>

            <!-- UI Header: Browser/Dashboard Panel controls -->
            <div class="flex items-center justify-between border-b border-gray-100 pb-3">
              <div class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-red-400/80"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-yellow-400/80"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
              </div>
              <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Cavallo Stable Feed</span>
              <span class="w-5 h-5 rounded bg-gray-50/50 flex items-center justify-center border border-gray-100">
                <i class="pi pi-expand text-[7px] text-gray-400"></i>
              </span>
            </div>

            <!-- Central stable feed with horse mascot inside -->
            <div class="relative flex-grow flex justify-center items-end overflow-visible h-full mt-4">
              
              <!-- Subtle camera focus bracket overlays for UI look -->
              <div class="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 opacity-30 pointer-events-none"
                   :class="currentAccent === 'gold' ? 'border-gold-500' : 'border-emerald-500'"></div>
              <div class="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 opacity-30 pointer-events-none"
                   :class="currentAccent === 'gold' ? 'border-gold-500' : 'border-emerald-500'"></div>
              <div class="absolute bottom-4 left-2 w-4 h-4 border-b-2 border-l-2 opacity-30 pointer-events-none"
                   :class="currentAccent === 'gold' ? 'border-gold-500' : 'border-emerald-500'"></div>
              <div class="absolute bottom-4 right-2 w-4 h-4 border-b-2 border-r-2 opacity-30 pointer-events-none"
                   :class="currentAccent === 'gold' ? 'border-gold-500' : 'border-emerald-500'"></div>

              <!-- Main Mascot Image -->
              <img :src="blackHorseMascot" 
                   alt="Mascot Kuda Hitam Cavallo" 
                   class="w-[90%] h-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)] relative z-10 animate-float translate-y-3" />
            </div>

            <!-- UI Footer: Stable Feed telemetry info -->
            <div class="border-t border-gray-100 pt-3 flex justify-between items-center text-[8px] sm:text-[9px] text-gray-400 font-bold uppercase tracking-wider">
              <div class="flex items-center gap-1.5">
                <span class="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                      :class="currentAccent === 'gold' ? 'bg-gold-500' : 'bg-emerald-500'"></span>
                <span>Live Paddock #03</span>
              </div>
              <div class="flex items-center gap-1">
                <i class="pi pi-cog text-[8px] animate-spin-slow"></i>
                <span>98% STABIL</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES / BENEFITS SECTION -->
    <section id="features" class="py-20 md:py-24 px-4 md:px-8 bg-[#f5f5f2]/50 relative border-t border-b border-gray-200/40">
      <div class="max-w-7xl mx-auto">
        
        <!-- Header Text -->
        <div class="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span class="text-xs uppercase font-bold tracking-[0.25em]"
                :class="currentAccent === 'gold' ? 'text-gold-600' : 'text-emerald-600'">
            Standar Tertinggi
          </span>
          <h2 class="text-3xl md:text-4xl font-bold text-charcoal-900 font-sans">
            Mengapa Memilih Layanan Cavallo?
          </h2>
          <p class="text-sm md:text-base text-charcoal-600 font-light">
            Kami mengintegrasikan tradisi aristokrat dengan keahlian perawatan modern untuk memberikan kenyamanan mutlak bagi kuda kesayangan Anda.
          </p>
        </div>

        <!-- Features Cards Grid (using PrimeVue <p-card>) -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <p-card v-for="(feat, index) in features" 
                  :key="index"
                  class="glass-panel glass-panel-hover overflow-hidden rounded-2xl border-gray-200/50 bg-white/90 shadow-md shadow-gray-200/20 text-charcoal-800">
            
            <template #title>
              <div class="flex items-center gap-4 mb-3">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-colors duration-300"
                     :class="currentAccent === 'gold' ? 'bg-gold-50 text-gold-500 border border-gold-500/20' : 'bg-emerald-50 text-emerald-500 border border-emerald-500/20'">
                  <i :class="feat.icon"></i>
                </div>
                <h3 class="text-lg md:text-xl font-bold text-charcoal-900 leading-tight">
                  {{ feat.title }}
                </h3>
              </div>
            </template>

            <template #content>
              <p class="text-sm text-charcoal-600 leading-relaxed font-light">
                {{ feat.desc }}
              </p>
            </template>
          </p-card>
        </div>
      </div>
    </section>

    <!-- GALLERY / PRODUCT SECTION (using PrimeVue <p-carousel>) -->
    <section id="gallery" class="py-20 md:py-24 px-4 md:px-8 relative">
      
      <!-- Ambient light effect -->
      <div class="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px] opacity-10 pointer-events-none -z-10 transition-all duration-700"
           :class="currentAccent === 'gold' ? 'bg-gold-400' : 'bg-emerald-400'"></div>

      <div class="max-w-7xl mx-auto">
        
        <!-- Header Text -->
        <div class="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span class="text-xs uppercase font-bold tracking-[0.25em]"
                :class="currentAccent === 'gold' ? 'text-gold-600' : 'text-emerald-600'">
            Galeri Keindahan & Fasilitas
          </span>
          <h2 class="text-3xl md:text-4xl font-bold text-charcoal-900">
            Eksplorasi Keanggunan Cavallo
          </h2>
          <p class="text-sm md:text-base text-charcoal-600 font-light">
            Saksikan keindahan fisik keturunan murni kami dan kenyamanan mutlak yang ditawarkan oleh fasilitas peternakan premium Cavallo.
          </p>
        </div>

        <!-- Premium PrimeVue Carousel - Portrait aspect ratio layout -->
        <div class="bg-white p-4 md:p-6 rounded-3xl border border-gray-200/60 shadow-xl">
          <p-carousel :value="galleryImages" 
                      :numVisible="3" 
                      :numScroll="1" 
                      :circular="true" 
                      :autoplayInterval="5000"
                      :responsiveOptions="responsiveOptions"
                      class="custom-carousel">
            
            <template #item="slotProps">
              <div class="p-3">
                <div class="relative overflow-hidden rounded-2xl border border-gray-150 group aspect-[3/4] w-full shadow-md">
                  
                  <!-- Carousel Image (Portrait Ratio) -->
                  <img :src="slotProps.data.src" 
                       :alt="slotProps.data.title" 
                       class="w-full h-full object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-105" />
                  
                  <!-- Content Overlay Gradient (High Contrast Dark Overlay) -->
                  <div class="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent flex flex-col justify-end p-6 text-left">
                    <span class="text-[9px] uppercase font-bold tracking-[0.2em] mb-1"
                          :class="currentAccent === 'gold' ? 'text-gold-400' : 'text-emerald-400'">
                      Aset Autentik Cavallo
                    </span>
                    <h3 class="text-lg font-bold text-white mb-1.5 leading-tight">
                      {{ slotProps.data.title }}
                    </h3>
                    <p class="text-xs text-gray-300 font-light line-clamp-2 leading-relaxed">
                      {{ slotProps.data.subtitle }}
                    </p>
                  </div>

                  <!-- Decorative Border Ring on Hover -->
                  <div class="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-2xl transition-all duration-300 pointer-events-none"></div>
                </div>
              </div>
            </template>
          </p-carousel>
        </div>
      </div>
    </section>

    <!-- TESTIMONIAL SECTION -->
    <section id="testimonials" class="py-20 md:py-24 px-4 md:px-8 bg-[#f5f5f2]/40 relative border-t border-b border-gray-200/40">
      <div class="max-w-7xl mx-auto">
        
        <!-- Header Text -->
        <div class="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span class="text-xs uppercase font-bold tracking-[0.25em]"
                :class="currentAccent === 'gold' ? 'text-gold-600' : 'text-emerald-600'">
            Suara Anggota Elite
          </span>
          <h2 class="text-3xl md:text-4xl font-bold text-charcoal-900">
            Ulasan Pengguna Istimewa
          </h2>
          <p class="text-sm md:text-base text-charcoal-600 font-light">
            Pengalaman nyata dari para profesional, atlet, dan pemilik kuda yang telah mempercayakan perjalanannya bersama Cavallo.
          </p>
        </div>

        <!-- Testimonials Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="(testi, index) in testimonials" 
               :key="index"
               class="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col justify-between relative overflow-hidden bg-white shadow-md border-gray-200/50">
            
            <!-- Decorative Quote Icon background -->
            <div class="absolute -top-3 -right-3 text-7xl font-serif text-charcoal-900/[0.03] pointer-events-none select-none">
              “
            </div>

            <!-- Review Text -->
            <div class="space-y-4">
              
              <!-- Stars Rating -->
              <div class="flex items-center gap-1">
                <i v-for="star in testi.rating" 
                   :key="star" 
                   class="pi pi-star-fill text-xs"
                   :class="currentAccent === 'gold' ? 'text-gold-500' : 'text-emerald-500'"></i>
              </div>

              <!-- Text -->
              <p class="text-sm text-charcoal-700 leading-relaxed font-light italic">
                "{{ testi.text }}"
              </p>
            </div>

            <!-- Profile Info with Avatar -->
            <div class="flex items-center gap-4 pt-6 mt-6 border-t border-gray-150">
              <p-avatar :image="testi.avatar" 
                        shape="circle" 
                        size="large"
                        class="border-2"
                        :class="currentAccent === 'gold' ? 'border-gold-500/30' : 'border-emerald-500/30'" />
              <div>
                <h4 class="text-sm font-bold text-charcoal-900">{{ testi.name }}</h4>
                <p class="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{{ testi.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- INTERACTIVE NEWSLETTER SECTION -->
    <section id="newsletter" class="py-20 md:py-24 px-4 md:px-8 relative overflow-hidden">
      
      <!-- Absolute visual decoration -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] rounded-full blur-[140px] opacity-10 pointer-events-none -z-10 transition-all duration-700"
           :class="currentAccent === 'gold' ? 'bg-gold-400' : 'bg-emerald-400'"></div>

      <div class="max-w-4xl mx-auto glass-panel border border-gold-500/10 rounded-3xl p-8 md:p-16 text-center space-y-8 relative bg-white/95 shadow-xl shadow-gold-500/5">
        
        <!-- Premium Badge -->
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-full border mb-2"
             :class="currentAccent === 'gold' ? 'border-gold-500/30 text-gold-600 bg-gold-50' : 'border-emerald-500/30 text-emerald-600 bg-emerald-50'">
          <i class="pi pi-envelope text-lg"></i>
        </div>

        <div class="space-y-4">
          <h2 class="text-2xl md:text-4xl font-bold text-charcoal-900">
            Ingin Bergabung dengan Elite Circle?
          </h2>
          <p class="text-sm md:text-base text-charcoal-600 max-w-xl mx-auto font-light">
            Dapatkan katalog keturunan kuda hitam premium terbaru, undangan event tertutup, dan tips perawatan elit langsung di kotak masuk Anda.
          </p>
        </div>

        <!-- Interactive Form -->
        <div class="max-w-md mx-auto relative z-10">
          <form v-if="!newsletterSubmitted" @submit.prevent="handleNewsletter" class="flex flex-col sm:flex-row gap-3">
            <input v-model="emailInput" 
                   type="email" 
                   required
                   placeholder="Masukkan alamat email Anda" 
                   class="flex-grow bg-gray-50 border border-gray-200 focus:border-gold-500/60 focus:bg-white text-charcoal-900 rounded-xl px-5 py-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:ring-1 focus:ring-gold-500/20" />
            
            <p-button type="submit" 
                      label="Langganan" 
                      class="border-none font-bold px-6 py-4 rounded-xl transition-all text-white shrink-0 shadow-md cursor-pointer"
                      :class="currentAccent === 'gold' ? 'bg-gold-500 hover:bg-gold-600' : 'bg-emerald-500 hover:bg-emerald-600'" />
          </form>

          <!-- Success State -->
          <div v-else class="p-6 bg-emerald-50 border border-emerald-200/60 rounded-xl animate-[fadeIn_0.5s_ease-out] flex items-center justify-center gap-3">
            <i class="pi pi-check-circle text-xl text-emerald-600"></i>
            <span class="text-sm font-bold text-emerald-800">Terima kasih! Undangan elite sedang dikirim ke email Anda.</span>
          </div>
        </div>

        <!-- Privacy Disclaimer -->
        <p class="text-[10px] text-gray-400 font-semibold">
          Kami menghargai privasi Anda. Tidak ada spam, batalkan langganan kapan saja dengan satu klik.
        </p>
      </div>
    </section>

    <!-- FOOTER (Contrast Elegant Dark) -->
    <footer class="bg-charcoal-950 border-t border-white/5 pt-16 pb-8 px-4 md:px-8 text-xs text-gray-500">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/5">
          
          <!-- Brand Info -->
          <div class="md:col-span-5 space-y-4">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-lg bg-gradient-to-tr flex items-center justify-center font-bold"
                   :class="currentAccent === 'gold' ? 'from-gold-500 to-yellow-300' : 'from-emerald-500 to-teal-300'">
                <i class="pi pi-bolt text-charcoal-950 text-xs"></i>
              </div>
              <span class="font-bold text-white tracking-widest text-sm">CAVALLO ELITE</span>
            </div>
            <p class="text-xs text-gray-500 leading-relaxed font-light max-w-sm">
              Cavallo Elite adalah platform gaya hidup equestrian termewah yang menghadirkan kuda hitam keturunan murni berprestasi, fasilitas stable kelas satu, dan jaringan komunitas berkuda internasional terpercaya.
            </p>
          </div>

          <!-- Navigation Links Quick Access -->
          <div class="md:col-span-4 grid grid-cols-2 gap-6">
            <div class="space-y-3">
              <h4 class="text-xs font-bold uppercase tracking-wider text-white">Layanan Kami</h4>
              <ul class="space-y-2 font-light text-gray-500">
                <li><a @click.prevent="scrollToSection('features')" href="#" class="hover:text-white transition-colors">Peternakan Kuda</a></li>
                <li><a @click.prevent="scrollToSection('features')" href="#" class="hover:text-white transition-colors">Fasilitas Paddock</a></li>
                <li><a @click.prevent="scrollToSection('gallery')" href="#" class="hover:text-white transition-colors">Katalog Kuda</a></li>
                <li><a @click.prevent="scrollToSection('newsletter')" href="#" class="hover:text-white transition-colors">Elite Membership</a></li>
              </ul>
            </div>
            <div class="space-y-3">
              <h4 class="text-xs font-bold uppercase tracking-wider text-white">Perusahaan</h4>
              <ul class="space-y-2 font-light text-gray-500">
                <li><a href="#" class="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Hubungi Kami</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Karir Elit</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Kebijakan Privasi</a></li>
              </ul>
            </div>
          </div>

          <!-- Social Medias & Contact -->
          <div class="md:col-span-3 space-y-4">
            <h4 class="text-xs font-bold uppercase tracking-wider text-white">Ikuti Perjalanan Kami</h4>
            <p class="font-light text-gray-500">Dapatkan update terkini tentang dunia equestrian elite kami.</p>
            
            <div class="flex items-center gap-3">
              <a href="#" class="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center transition-all hover:bg-white/10"
                 :class="currentAccent === 'gold' ? 'hover:text-gold-400 hover:border-gold-500/30' : 'hover:text-emerald-400 hover:border-emerald-500/30'">
                <i class="pi pi-instagram"></i>
              </a>
              <a href="#" class="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center transition-all hover:bg-white/10"
                 :class="currentAccent === 'gold' ? 'hover:text-gold-400 hover:border-gold-500/30' : 'hover:text-emerald-400 hover:border-emerald-500/30'">
                <i class="pi pi-youtube"></i>
              </a>
              <a href="#" class="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center transition-all hover:bg-white/10"
                 :class="currentAccent === 'gold' ? 'hover:text-gold-400 hover:border-gold-500/30' : 'hover:text-emerald-400 hover:border-emerald-500/30'">
                <i class="pi pi-facebook"></i>
              </a>
              <a href="#" class="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center transition-all hover:bg-white/10"
                 :class="currentAccent === 'gold' ? 'hover:text-gold-400 hover:border-gold-500/30' : 'hover:text-emerald-400 hover:border-emerald-500/30'">
                <i class="pi pi-twitter"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Copyright Info -->
        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-light text-[11px]">
          <span>© 2026 Cavallo Elite Premium. Semua Hak Dilindungi Undang-Undang.</span>
          <div class="flex items-center gap-6">
            <a href="#" class="hover:text-white transition-colors">Syarat Ketentuan</a>
            <a href="#" class="hover:text-white transition-colors">Pernyataan Legal</a>
          </div>
        </div>
      </div>
    </footer>

  </div>
</template>

<style>
/* Custom style adaptations for PrimeVue Carousel buttons under light luxury skin */
.custom-carousel .p-carousel-prev,
.custom-carousel .p-carousel-next {
  background: rgba(0, 0, 0, 0.03) !important;
  border: 1px solid rgba(0, 0, 0, 0.08) !important;
  color: #1c1b1a !important;
  border-radius: 50% !important;
  width: 40px !important;
  height: 40px !important;
  transition: all 0.3s ease !important;
  cursor: pointer !important;
}

.custom-carousel .p-carousel-prev:hover,
.custom-carousel .p-carousel-next:hover {
  background: rgba(0, 0, 0, 0.08) !important;
  border-color: rgba(217, 166, 20, 0.3) !important;
}

.custom-carousel .p-carousel-indicator-button {
  background-color: rgba(0, 0, 0, 0.1) !important;
  border-radius: 4px !important;
  width: 24px !important;
  height: 4px !important;
  transition: all 0.3s ease !important;
}

.custom-carousel .p-carousel-indicator.p-carousel-indicator-active .p-carousel-indicator-button {
  background-color: v-bind('currentAccent === "gold" ? "#d9a614" : "#10b981"') !important;
  width: 32px !important;
}

/* Base keyframes for animations */
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-15px);
  }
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
</style>
