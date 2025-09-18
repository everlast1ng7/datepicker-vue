<script lang="ts" setup>
    import PolicyLayout from '@/components/PolicyLayout.vue';
    import HeaderBlock from '@/components/HeaderBlock.vue';
    import FooterBlock from '@/components/FooterBlock.vue';

    const aboutSections = [
        {
            title: 'Our Mission',
            paragraphs: [
                `Our goal is to make your search for the perfect Canadian hotel effortless. With a carefully curated selection, detailed descriptions, and easy-to-use tools, we simplify your trip planning process.`
            ]
        },
        {
            title: 'What Sets Us Apart',
            paragraphs: [
                `- Extensive Hotel Selection: Whether you’re looking for a budget-friendly 3-star or a luxurious 5-star hotel, we’ve got something for you.`,
                `- Tailored Categories: Quickly find your ideal stay by searching through categories like luxury hotels, affordable options, family resorts, and casino hotels.`,
                `- Italy-Centric Expertise: We focus exclusively on Italian destinations, offering insights into everything from Rome’s historic charm to the serene beaches of Sardinia.`,
                `- Transparency and Trust: Each listing includes honest reviews, accurate descriptions, and up-to-date pricing to help you make an informed choice.`
            ]
        },
        {
            title: 'Our Vision',
            paragraphs: [
                `We aim to become the leading platform for Italian hotel recommendations, inspiring unforgettable travel experiences across the country by showcasing the wide variety of hospitality options available.`
            ]
        },
        {
            title: 'Why Choose Explorer?',
            paragraphs: [
                `- Focused on Italian Travel: We specialize in Italian hotels, providing the most relevant and reliable options for your destination.`,
                `- User-Friendly Experience: Effortlessly search, filter, and compare hotels by location, amenities, and budget.`,
                `- Commitment to Quality: We highlight accommodations that meet the highest standards of comfort and service.`
            ]
        },
        {
            title: 'Plan Your Stay in Italy',
            paragraphs: [
                `From the iconic streets of Rome to the tranquil landscapes of Tuscany, Explorer connects you with the best hotels Italy has to offer. Explore options that match your travel needs and let us simplify your planning.`
            ]
        },
        {
            title: 'Contact Us',
            paragraphs: [
                `For inquiries or assistance, feel free to reach out to us:`,
                `suppotr@explorerwiz.com`
            ]
        }
    ];
</script>

<template>
    <header-block variant="color" logoColor="#F34C3F" listColor="#191919"></header-block>
    <policy-layout
        title="About Us"
        text="Explorer is your guide to the best hotels in Italy. From luxurious properties in Milano to affordable stays in Turin, business hotels in Rome, and casino resorts in Palremo, we offer a variety of high-quality options for every type of traveler and budget."
        :sections="aboutSections"
    ></policy-layout>
    <footer-block></footer-block>
</template>
