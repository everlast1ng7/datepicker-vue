<script setup lang="ts">
    import FooterBlock from '@/components/FooterBlock.vue';
    import HotelsLayout from '@/components/HotelsLayout.vue';

    import img from '@/assets/img/featuredHotelsPage/bg-img.webp';

    import img1 from '@/assets/img/hotelsImages/featuredHotels/img1.webp';
    import img2 from '@/assets/img/hotelsImages/featuredHotels/img2.webp';
    import img3 from '@/assets/img/hotelsImages/featuredHotels/img3.webp';
    import img4 from '@/assets/img/hotelsImages/featuredHotels/img4.webp';
    import img5 from '@/assets/img/hotelsImages/featuredHotels/img5.webp';
    import img6 from '@/assets/img/hotelsImages/featuredHotels/img6.webp';
    import img7 from '@/assets/img/hotelsImages/featuredHotels/img7.webp';
    import img8 from '@/assets/img/hotelsImages/featuredHotels/img8.webp';
    import img9 from '@/assets/img/hotelsImages/featuredHotels/img9.webp';
    import img10 from '@/assets/img/hotelsImages/featuredHotels/img10.webp';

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
            titleHotel: 'Mandarin Oriental',
            country: 'Milano, Italy',
            price: 'from €1 000 to €3 500',
            description:
                'A sophisticated retreat in the heart of Milan, offering world-class business facilities and luxury accommodations inspired by Italian and Asian design.',
            points: [
                'Business lounge',
                'Private meeting spaces',
                'Gourmet restaurants',
                'Wellness SPA',
                'Indoor pool'
            ]
        },
        {
            imgHotel: img2,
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
            imgHotel: img3,
            titleHotel: 'Excelsior Hotel Gallia',
            country: 'Milano, Italy',
            price: 'from €750 to €2 500',
            description:
                'A landmark of elegance and innovation, offering state-of-the-art business services and luxurious accommodations in Milan’s business district.',
            points: [
                'High-tech conference rooms',
                'Executive lounge',
                'Rooftop bar',
                'Wellness SPA',
                'Rolls-Royce chauffeur service'
            ]
        },
        {
            imgHotel: img4,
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
                'Lounge with DJ performancess'
            ]
        },
        {
            imgHotel: img5,
            titleHotel: 'Meridian Stay',
            country: 'Trieste, Italy',
            price: 'from €150 to €300',
            description:
                'A chic and affordable hotel blending modern design with cozy touches, located in a vibrant part of the city.',
            points: [
                'Business lounge',
                'Cocktail bar',
                'Fully equipped gym',
                'Free high-speed Wi-Fi',
                'Bike rentals'
            ]
        },
        {
            imgHotel: img6,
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
                'Wine cellars'
            ]
        },
        {
            imgHotel: img7,
            titleHotel: 'St. Regis Rome',
            country: 'Rome, Italy',
            price: 'from €700 to €2 000',
            description:
                'A historic five-star hotel blending classic Roman grandeur with modern business conveniences, located near key landmarks',
            points: [
                'Executive meeting rooms',
                'Butler service',
                'Luxury SPA',
                'Fine dining',
                'Chauffeur service'
            ]
        },
        {
            imgHotel: img8,
            titleHotel: 'The Gritti Palace',
            country: 'Venice, Italy',
            price: 'from €1 000 to €3 500',
            description:
                'A historic palace transformed into a luxurious business-friendly hotel, offering exquisite Venetian interiors and exceptional service.',
            points: [
                'Conference facilities',
                'Waterfront dining',
                'Private boat transfers',
                'SPA',
                'Personal concierge'
            ]
        },
        {
            imgHotel: img9,
            titleHotel: 'Celeste Garden Hotel',
            country: 'Verona, Italy',
            price: 'from €160 to €320',
            description:
                'A serene retreat offering a blend of elegance and affordability, with lush green spaces and a peaceful atmosphere.',
            points: [
                'Garden courtyard',
                'On-site spa',
                'Lounge bar',
                'Cozy suites',
                'Shuttle service'
            ]
        },
        {
            imgHotel: img10,
            titleHotel: 'The Aureus Grand Casino',
            country: 'Turin, Italy',
            price: 'from €740 to €2 900',
            description:
                'A glamorous Art Deco-inspired hotel reminiscent of the Roaring Twenties, ideal for a stylish getaway.',
            points: [
                'Gatsby-style casino',
                'Cocktail lounge',
                'Full-service spa',
                'Live jazz performances',
                'Boutique shopping'
            ]
        }
    ];

    const titlePage = 'Featured Hotels';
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
