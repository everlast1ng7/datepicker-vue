<script lang="ts" setup>
    import PolicyLayout from '@/components/PolicyLayout.vue';
    import HeaderBlock from '@/components/HeaderBlock.vue';
    import FooterBlock from '@/components/FooterBlock.vue';

    const termsSections = [
        {
            title: 'Use of the Website',
            paragraphs: [
                `You may use Explorer for lawful purposes only.`,
                `You agree not to misuse the website, interfere with its functionality, or access it in an unauthorized manner.`,
                `The website and its content are intended for personal, non-commercial use unless otherwise agreed upon.`
            ]
        },
        {
            title: 'Services Provided',
            paragraphs: [
                `Explorer serves as an information platform to help users find hotels and accommodations in Canada.`,
                `We do not own, manage, or operate the hotels listed on our platform. All bookings are subject to the terms and conditions of the respective hotels or booking providers.`,
                `nformation provided on the website, including prices, availability, and descriptions, is accurate to the best of our knowledge but is subject to change without notice.`
            ]
        },
        {
            title: 'User Responsibilities',
            paragraphs: [
                `Ensure that the information you provide (e.g., during inquiries or form submissions) is accurate and complete.`,
                `Refrain from using the website to post or distribute any harmful, illegal, or inappropriate content.`,
                `It is your responsibility to review the terms, policies, and conditions of third-party hotel providers before completing a booking.`
            ]
        },
        {
            title: 'Intellectual Property',
            paragraphs: [
                `All content on Explorer, including text, images, logos, and design elements, is the property of Explorer or its content providers and is protected under intellectual property laws.`,
                `You may not copy, reproduce, distribute, or modify any content without our prior written consent.`
            ]
        },
        {
            title: 'Third-Party Links',
            paragraphs: [
                `Our website may contain links to third-party websites, including hotel booking platforms. These links are provided for convenience and informational purposes only.`,
                `Explorer does not endorse or assume responsibility for the content, policies, or practices of third-party websites. Use these links at your own risk.`
            ]
        },
        {
            title: 'Your Rights',
            paragraphs: [
                `You have the following rights regarding your personal information:`,
                `- Access: Request access to the personal data we hold about you`,
                `- Correction: Update or correct inaccuracies in your information`,
                `- Deletion: Request the deletion of your data, subject to legal and business obligations`,
                `- Withdrawal of Consent: Opt-out of receiving promotional emails or updates at any time`,
                `To exercise these rights, please contact us at info@explorerwiz.com.`
            ]
        },
        {
            title: 'Third-Party Links',
            paragraphs: [
                `Our website may contain links to third-party sites, including hotel booking platforms. We are not responsible for the privacy practices of these external sites and recommend reviewing their privacy policies before sharing personal information.`
            ]
        },
        {
            title: 'Limitation of Liability',
            paragraphs: [
                `Explorer is not liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use our website or services.`,
                `We are not responsible for errors, omissions, or inaccuracies in the information provided by third-party hotel providers.`,
                `Explorer does not guarantee the availability, pricing, or quality of any accommodations listed on our platform.`
            ]
        },
        {
            title: 'Privacy',
            paragraphs: [
                `Your use of the website is also governed by our Privacy Policy. By using Explorer, you agree to the collection and use of your information as described in our Privacy Policy.`
            ]
        },
        {
            title: 'Changes to the Terms',
            paragraphs: [
                `Explorer reserves the right to modify these Terms and Conditions at any time without prior notice.`,
                `Continued use of the website following any changes constitutes acceptance of the updated terms. Please review this page periodically for updates.`
            ]
        },
        {
            title: 'Termination',
            paragraphs: [
                `Explorer may suspend or terminate your access to the website at any time for violating these terms or engaging in unauthorized or harmful behavior.`
            ]
        },
        {
            title: 'Governing Law',
            paragraphs: [
                `These Terms and Conditions are governed by and construed in accordance with the laws of [Your Province/Territory], Italy. Any disputes will be resolved in the courts of [Your Province/Territory].`
            ]
        },
        {
            title: 'Contact Us',
            paragraphs: [
                `If you have any questions or concerns regarding these Terms and Conditions, please contact us at:`,
                `Email: info@explorerwiz.com`,
                `We are committed to providing clarity and addressing any concerns related to the use of our website or services.`
            ]
        }
    ];
</script>

<template>
    <header-block variant="color" logoColor="#F34C3F" listColor="#191919"></header-block>
    <policy-layout
        title="Terms and Conditions"
        text="Welcome to Explorer. These Terms and Conditions govern your use of our website and services. By accessing or using our website, you agree to be bound by these terms. Please read them carefully. If you do not agree to these terms, please refrain from using our website."
        :sections="termsSections"
    ></policy-layout>
    <footer-block></footer-block>
</template>
