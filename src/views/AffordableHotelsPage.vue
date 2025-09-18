<script setup lang="ts">
    import FooterBlock from '@/components/FooterBlock.vue';
    import HotelsLayout from '@/components/HotelsLayout.vue';

    import img from '@/assets/img/affordableHotelsPage/bg-img.webp';

    import img1 from '@/assets/img/hotelsImages/affordableHotels/img1.webp';
    import img2 from '@/assets/img/hotelsImages/affordableHotels/img2.webp';
    import img3 from '@/assets/img/hotelsImages/affordableHotels/img3.webp';
    import img4 from '@/assets/img/hotelsImages/affordableHotels/img4.webp';
    import img5 from '@/assets/img/hotelsImages/affordableHotels/img5.webp';
    import img6 from '@/assets/img/hotelsImages/affordableHotels/img6.webp';
    import img7 from '@/assets/img/hotelsImages/affordableHotels/img7.webp';
    import img8 from '@/assets/img/hotelsImages/affordableHotels/img8.webp';
    import img9 from '@/assets/img/hotelsImages/affordableHotels/img9.webp';
    import img10 from '@/assets/img/hotelsImages/affordableHotels/img10.webp';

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
            titleHotel: 'Aurora Haven Hotel',
            country: 'Bologna, Italy',
            price: 'from €180 to €350',
            description:
                'A stylish and comfortable hotel with modern amenities, perfect for a relaxing stay in the heart of the city.',
            points: ['Rooftop terrace', 'Fitness center', 'Complimentary breakfast', 'Airport transfer', 'Cozy rooms with city views']
        },
        {
            imgHotel: img2,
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
            imgHotel: img3,
            titleHotel: 'Solis Grand Hotel',
            country: 'Genoa, Italy',
            price: 'from €190 to €380',
            description:
                'A modern and inviting hotel with sleek interiors and excellent service, ideal for travelers seeking comfort without breaking the bank.',
            points: [
                'Rooftop pool',
                'Gourmet restaurant',
                'Wellness center',
                'Private parking',
                'Concierge service'
            ]
        },
        {
            imgHotel: img4,
            titleHotel: 'Verano Suites',
            country: 'Milano, Italy',
            price: 'from €140 to €290',
            description:
                'A contemporary boutique hotel offering cozy rooms and a welcoming ambiance, just steps from key city attractions.',
            points: ['Breakfast buffet', 'In-room workspaces', 'Pet-friendly', 'Café with local delicacies', 'Late check-out options']
        },
        {
            imgHotel: img5,
            titleHotel: 'Eclipse Retreat Hotel',
            country: 'Perugia, Italy',
            price: 'from €170 to €330',
            description:
                'A peaceful getaway with stylish interiors and a relaxing atmosphere, perfect for couples and solo travelers.',
            points: [
                'Indoor pool',
                'Spa treatments',
                'Rooftop lounge',
                'Airport shuttle',
                'On-site dining'
            ]
        },
        {
            imgHotel: img6,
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
            imgHotel: img7,
            titleHotel: 'Seraphina Boutique Hotel',
            country: 'Palermo, Italy',
            price: 'from €160 to €310',
            description:
                'A charming boutique hotel with personalized service and elegant interiors, offering a peaceful urban retreat.',
            points: [
                'Terrace garden',
                'Fine dining restaurant',
                'Concierge service',
                'Relaxing SPA',
                'Express check-in'
            ]
        },
        {
            imgHotel: img8,
            titleHotel: 'Lume City Hotel',
            country: 'Bari, Italy',
            price: 'from €130 to €260',
            description:
                'A sleek and stylish hotel offering affordable luxury with minimalist interiors and top-tier comfort.',
            points: [
                'Modern rooms with smart controls',
                'Gym & wellness area',
                'Cozy café',
                'Free parking',
                'Co-working space'
            ]
        },
        {
            imgHotel: img9,
            titleHotel: 'Havenstone Lodge',
            country: 'Cagliari, Italy',
            price: 'from €140 to €280',
            description:
                'A welcoming hotel that combines contemporary style with home-like comfort, ideal for both short and extended stays.',
            points: [
                'Outdoor patio',
                'Complimentary breakfast',
                '24/7 front desk',
                'Stylish lounge area',
                'Private shuttle'
            ]
        },
        {
            imgHotel: img10,
            titleHotel: 'Nova Vista Hotel',
            country: 'Parma, Italy',
            price: 'from €150 to €290',
            description:
                'A trendy and well-designed hotel offering a stylish yet budget-friendly stay for modern travelers.',
            points: [
                'Rooftop bar with panoramic views',
                'In-room dining options',
                'Wellness area with sauna',
                'Event space for private gatherings',
                'Eco-friendly initiatives'
            ]
        }
    ];

    const titlePage = 'Affordable Hotels';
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
