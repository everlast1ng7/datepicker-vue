<script lang="ts" setup>
    import PolicyLayout from '@/components/PolicyLayout.vue';
    import HeaderBlock from '@/components/HeaderBlock.vue';
    import FooterBlock from '@/components/FooterBlock.vue';

    const disclaimerSections = [
        {
            title: 'Informational Purposes Only',
            paragraphs: [
                `This website is intended for informational purposes only.`,
                `The content provided does not constitute professional travel, financial, or legal advice.`,
                `Users should verify all information independently before making any travel-related decisions.`
            ]
        },
        {
            title: 'Accuracy of Information',
            paragraphs: [
                `While we strive to provide accurate and up-to-date information, we do not guarantee the completeness, accuracy, or reliability of the details presented.`,
                `Hotel listings, prices, and availability may vary based on booking dates, seasonal rates, and hotel policies.`,
                `Users are encouraged to confirm specific details directly with the hotel or booking provider before finalizing any reservations.`
            ]
        },
        {
            title: 'Third-Party Links and Services',
            paragraphs: [
                `This website may include links to third-party websites for informational purposes.`,
                `We do not control or endorse the content, policies, or services of third-party sites and are not responsible for their accuracy or reliability.`
            ]
        },
        {
            title: 'Limitation of Liability',
            paragraphs: [
                `The use of this website is at the user’s own risk.`,
                `We are not liable for any direct or indirect losses, damages, or inconveniences resulting from the use of the information provided.`,
                `Users are responsible for their travel choices and should ensure that accommodations meet their specific requirements.`
            ]
        },
        {
            title: 'Changes to the Disclaimer',
            paragraphs: [
                `This disclaimer may be updated periodically. Continued use of the website implies acceptance of any changes.`,
                `Users are encouraged to review this disclaimer regularly to stay informed.`
            ]
        }
    ];
</script>

<template>
    <header-block variant="color" logoColor="#F34C3F" listColor="#191919"></header-block>
    <policy-layout
        title="Disclaimer"
        text="This disclaimer outlines the limitations of liability and responsibilities regarding the use of this website. By accessing and using this website, you acknowledge and agree to the following terms."
        :sections="disclaimerSections"
    ></policy-layout>
    <footer-block></footer-block>
</template>
