<script setup lang="ts">
    import FooterBlock from '@/components/FooterBlock.vue';
    import HotelsLayout from '@/components/HotelsLayout.vue';

    import img from '@/assets/img/businessHotelsPage/bg-img.webp';

    import img1 from '@/assets/img/hotelsImages/businessHotels/img1.webp';
    import img2 from '@/assets/img/hotelsImages/businessHotels/img2.webp';
    import img3 from '@/assets/img/hotelsImages/businessHotels/img3.webp';
    import img4 from '@/assets/img/hotelsImages/businessHotels/img4.webp';
    import img5 from '@/assets/img/hotelsImages/businessHotels/img5.webp';
    import img6 from '@/assets/img/hotelsImages/businessHotels/img6.webp';
    import img7 from '@/assets/img/hotelsImages/businessHotels/img7.webp';
    import img8 from '@/assets/img/hotelsImages/businessHotels/img8.webp';
    import img9 from '@/assets/img/hotelsImages/businessHotels/img9.webp';
    import img10 from '@/assets/img/hotelsImages/businessHotels/img10.webp';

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
            titleHotel: 'BVLGARY HOTEL MILANO',
            country: 'Milano, Italy',
            price: 'from €990 to €2 500',
            description:
                'A refined blend of modern elegance and Italian heritage, offering top-tier business facilities and luxury accommodations in Milan’s fashion district.',
            points: ['Business center', 'Meeting rooms', 'Fine dining', 'SPA', 'Airport transfer']
        },
        {
            imgHotel: img2,
            titleHotel: 'Armani Hotel Milano',
            country: 'Milano, Italy',
            price: 'from €800 to €2 200',
            description:
                'Sleek, stylish retreat in the heart of Milan, featuring minimalist design and high-end services for business travelers.',
            points: [
                'Conference rooms',
                'Personal lifestyle manager',
                'SPA',
                'Rooftop bar',
                'Fitness center'
            ]
        },
        {
            imgHotel: img3,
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
            imgHotel: img4,
            titleHotel: 'Four Seasons Hotel Milano',
            country: 'Milano, Italy',
            price: 'from €800 to €2 500',
            description:
                'A refined blend of history and modern luxury, this former 15th-century convent offers top-tier business amenities and elegant accommodations in Milan’s fashion district.',
            points: ['Business center', 'Meeting rooms', 'Fine dining', 'SPA', 'Airport transfer']
        },
        {
            imgHotel: img5,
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
            imgHotel: img6,
            titleHotel: 'Hotel de Russie',
            country: 'Rome, Italy',
            price: 'from €850 to €2 800',
            description:
                'A luxurious oasis near Piazza del Popolo, combining five-star service with a tranquil courtyard—ideal for business and leisure travelers alike.',
            points: [
                'Executive meeting rooms',
                'Fine dining',
                'SPA ',
                'Private garden',
                'Limousine service'
            ]
        },
        {
            imgHotel: img7,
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
            imgHotel: img8,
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
            imgHotel: img9,
            titleHotel: 'Portrait Roma',
            country: 'Rome, Italy',
            price: 'from €950 to €3 200',
            description:
                'A boutique-style luxury hotel with personalized service, ideal for executives seeking exclusivity and comfort near the Spanish Steps.',
            points: [
                'Business lounge',
                'Bespoke concierge service',
                'Rooftop terrace',
                'Private airport transfers',
                'In-suite dining'
            ]
        },
        {
            imgHotel: img10,
            titleHotel: 'Aman Venice',
            country: 'Venice, Italy',
            price: 'from €1 500 to €5 000',
            description:
                'A palatial five-star hotel housed in a 16th-century Venetian building, offering exceptional privacy and exclusive business facilities.',
            points: [
                'Private boardrooms',
                'Personal butler service',
                'Fine dining',
                'SPA',
                'Private canal entrance'
            ]
        }
    ];

    const titlePage = 'Business Hotels';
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
