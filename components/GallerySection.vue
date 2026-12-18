<script setup lang="ts">
interface GalleryItem {
  name: string;
  description: string;
  image: string;
  alt: string;
}

const headingChars = 'From Our Kitchen'.split('');

const items: GalleryItem[] = [
  {
    name: 'Mutton Chukka',
    description: 'Slow-roasted tender mutton tossed with shallots, black pepper, and curry leaves.',
    image: 'images/gallery-1.jfif',
    alt: 'Mutton Chukka roasted with black pepper and curry leaves',
  },
  {
    name: 'Chicken Chukka',
    description: 'Boneless chicken pan-fried in traditional Dindigul masala until rich and aromatic.',
    image: 'images/gallery-2.jfif',
    alt: 'Chicken Chukka cooked in Dindigul spices',
  },
  {
    name: 'Egg Biryani',
    description: 'Fragrant seeraga samba rice layered with spiced boiled eggs and fresh herbs.',
    image: 'images/gallery-3.jfif',
    alt: 'Egg Biryani served with seeraga samba rice',
  },
  {
    name: 'Prawn Biryani',
    description: 'Juicy prawns simmered in coastal spices and folded into steamed dum rice.',
    image: 'images/gallery-4.jfif',
    alt: 'Prawn Biryani made with seeraga samba rice',
  },
  {
    name: 'Fish Fry',
    description: 'Marinated fish fillets shallow-fried crisp with turmeric, chilli, and fennel.',
    image: 'images/gallery-5.jfif',
    alt: 'Crispy South Indian spiced Fish Fry',
  },
  {
    name: 'Mutton Kola Urundai',
    description: 'Spiced minced mutton meatballs, crisp outside and tender within.',
    image: 'images/gallery-6.jfif',
    alt: 'Golden fried Mutton Kola Urundai meatballs',
  },
  {
    name: 'Brinjal Curry (Kathirikai)',
    description: 'Tangy, nutty brinjal curry simmered with tamarind and sesame, the classic biryani side.',
    image: 'images/gallery-7.jpg',
    alt: 'Traditional Brinjal Curry Kathirikai accompaniment for biryani',
  },
  {
    name: 'Onion Raita',
    description: 'Cool whipped curd with crisp onions, green chillies, and fresh coriander.',
    image: 'images/gallery-8.jpg',
    alt: 'Fresh Onion Raita served in a bowl',
  },
];
</script>

<template>
  <section
    id="gallery"
    tabindex="-1"
    aria-labelledby="gallery-heading"
    class="scroll-mt-20 py-14 lg:py-24 bg-cream/60 transition-colors duration-700 focus:outline-none"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8">
      <div data-reveal="fade-in" class="mb-10 lg:mb-12">
        <h2
          id="gallery-heading"
          data-reveal="split-text"
          class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal overflow-hidden"
        >
          <span
            v-for="(ch, i) in headingChars"
            :key="i"
            class="split-char"
          >{{ ch === ' ' ? '\u00A0' : ch }}</span>
        </h2>
        <div class="heading-bar w-16 h-1 bg-gold mt-4 mb-4 rounded-full" aria-hidden="true"></div>
        <p class="text-base md:text-lg text-charcoal/80 font-light">
          More of what's on the table at Thalapakatti.
        </p>
      </div>

      <ul class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
        <li
          v-for="(item, idx) in items"
          :key="item.name"
          data-reveal="scale-in"
          :data-delay="(idx % 4) * 100"
        >
          <figure
            tabindex="0"
            class="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gold/15 h-full flex flex-col transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md focus-visible:-translate-y-1 focus-visible:shadow-md"
          >
            <div class="relative overflow-hidden aspect-[4/3] bg-cream">
              <div class="ken-burns-slow w-full h-full transition-transform duration-300 ease-out group-hover:scale-105 group-focus-visible:scale-105">
                <ScrollImage
                  :src="item.image"
                  :alt="item.alt"
                  :width="480"
                  :height="360"
                  img-class="w-full h-full object-cover"
                />
              </div>
              <div
                class="absolute inset-0 bg-maroon/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 pointer-events-none"
                aria-hidden="true"
              ></div>
            </div>
            <figcaption class="p-4 flex-1 flex flex-col">
              <h3 class="font-heading text-lg font-semibold text-charcoal leading-snug transition-transform duration-300 group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5">
                {{ item.name }}
              </h3>
              <div
                class="w-10 h-0.5 bg-gold mt-1.5 mb-1.5 rounded-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                aria-hidden="true"
              ></div>
              <p class="text-xs md:text-sm text-charcoal/80 font-light mt-0.5 leading-relaxed">
                {{ item.description }}
              </p>
            </figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>
