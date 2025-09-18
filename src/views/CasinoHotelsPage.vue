<script setup lang="ts">
    import FooterBlock from '@/components/FooterBlock.vue';
    import HotelsLayout from '@/components/HotelsLayout.vue';

    import img from '@/assets/img/casinoHotelsPage/bg-img.webp';

    import img1 from '@/assets/img/hotelsImages/casinoHotels/img1.webp';
    import img2 from '@/assets/img/hotelsImages/casinoHotels/img2.webp';
    import img3 from '@/assets/img/hotelsImages/casinoHotels/img3.webp';
    import img4 from '@/assets/img/hotelsImages/casinoHotels/img4.webp';
    import img5 from '@/assets/img/hotelsImages/casinoHotels/img5.webp';
    import img6 from '@/assets/img/hotelsImages/casinoHotels/img6.webp';
    import img7 from '@/assets/img/hotelsImages/casinoHotels/img7.webp';
    import img8 from '@/assets/img/hotelsImages/casinoHotels/img8.webp';
    import img9 from '@/assets/img/hotelsImages/casinoHotels/img9.webp';
    import img10 from '@/assets/img/hotelsImages/casinoHotels/img10.webp';

    interface IList {
        imgHotel: string;
        titleHotel: string;
        country: string;
        price: string;
        description: string;
        points: string[];
    }

    const list: IList[] = [
        {
            imgHotel: img1,
            titleHotel: 'Imperial Fortuna Casino & Resort',
            country: 'Sanremo, Italy',
            price: 'from €680 to €2 100',
            description:
                'A sophisticated casino hotel blending old Hollywood glamour with modern comfort. Perfect for those who appreciate style and excitement.',
            points: ['Casino with VIP rooms', 'Live music and entertainment', 'Panoramic restaurant', 'Spa with sauna', 'Heated swimming pool']
        },
        {
            imgHotel: img2,
            titleHotel: 'Ember Crown Casino Resort',
            country: 'Bari, Italy',
            price: 'from €760 to €3 200',
            description:
                'A dazzling casino resort with a bold, modern design, offering an electrifying nightlife experience and top-tier gaming.',
            points: [
                '24/7 casino with slot machines',
                'Sports bar with live broadcasts',
                'Rooftop jacuzzi',
                'Buffet-style restaurant',
                'Business center'
            ]
        },
        {
            imgHotel: img3,
            titleHotel: 'Obsidian Mirage Casino Hotel',
            country: 'Genoa, Italy',
            price: 'from €590 to €1 600',
            description:
                'A luxurious coastal casino hotel with breathtaking sea views, offering a perfect mix of relaxation and excitement.',
            points: [
                'Casino with poker and table games',
                'Outdoor pool with bar',
                'Live concert venue',
                'Fitness center',
                'Wine cellar'
            ]
        },
        {
            imgHotel: img4,
            titleHotel: 'The Aureus Grand Casino',
            country: 'Turin, Italy',
            price: 'from €740 to €2 900',
            description:
                'A glamorous Art Deco-inspired hotel reminiscent of the Roaring Twenties, ideal for a stylish getaway.',
            points: ['Gatsby-style casino', 'Cocktail lounge', 'Full-service spa', 'Live jazz performances', 'Boutique shopping']
        },
        {
            imgHotel: img5,
            titleHotel: 'Fortuna Bay Casino Hotel',
            country: 'Palermo, Italy',
            price: 'from €880 to €2 100',
            description:
                'A Mediterranean-style retreat with an exclusive casino and a laid-back coastal vibe.',
            points: [
                'Casino with roulette and slots',
                'Outdoor pool with sun loungers',
                'Italian restaurant with a terrace',
                'Sauna and massage treatments',
                'Private beach access'
            ]
        },
        {
            imgHotel: img6,
            titleHotel: 'Zenith Royale Casino & Hotel',
            country: 'Catania, Italy',
            price: 'from €750 to €2 000',
            description:
                'A cutting-edge casino hotel designed for thrill-seekers, with high-energy gaming and top-tier amenities.',
            points: [
                'Casino with exclusive tournaments',
                'Sky bar on the rooftop',
                'Thermal spa facilities',
                'Fitness center',
                'Lounge with DJ performances'
            ]
        },
        {
            imgHotel: img7,
            titleHotel: 'Luminary Tower Casino Hotel',
            country: 'Florence, Italy',
            price: 'rom €800 to €3 000',
            description:
                'A sleek, contemporary casino resort featuring an ultra-modern design and premium gaming experience.',
            points: [
                'Casino with classic and VIP games',
                'Gourmet restaurant',
                'Wine bar with tastings',
                'Open-air terrace with city views',
                'Guided historical tours'
            ]
        },
        {
            imgHotel: img8,
            titleHotel: 'Crimson Veil Casino & Resort',
            country: 'Bari, Italy',
            price: 'from €480 to €2 600',
            description:
                'An elegant and cozy casino hotel located in the vibrant city center, ideal for both gaming and relaxation.',
            points: [
                'Casino with private gaming rooms',
                'Full-service spa with hammam',
                'Premium cocktail bar',
                'Live music and themed nights',
                'Fitness center'
            ]
        },
        {
            imgHotel: img9,
            titleHotel: 'Onyx Crest Casino & Lounge',
            country: 'Rome, Italy',
            price: 'from €1 000 to €5 600',
            description:
                'A sophisticated casino hotel designed for both high rollers and casual players, with an exclusive yet welcoming atmosphere.',
            points: [
                'Casino with custom high-stakes tables',
                'Exclusive whiskey & cigar lounge',
                'Luxury rooftop restaurant',
                'Indoor lap pool & wellness center',
                'Private meeting & event spaces'
            ]
        },
        {
            imgHotel: img10,
            titleHotel: 'Radiance Bay Casino Retreat',
            country: 'Verona, Italy',
            price: 'from €850 to €2 500',
            description:
                'A relaxed yet upscale casino resort with a coastal-inspired atmosphere, perfect for a luxurious getaway.',
            points: [
                'Open-air casino ',
                'Сlub with live DJs',
                'Seafood-focused fine dining',
                'Holistic spa & wellness experiences',
                'Sunrise & sunset terrace lounges'
            ]
        }
    ];

    const titlePage = 'Casino Hotels';
</script>

<template>
    <div>
        <HotelsLayout
            :img="img"
            :isDatepicker="false"
            title="Discover the best
hotels in Italy"
            :titlePage="titlePage"
            :list="list"
        />
        <footer-block></footer-block>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';
</style>
