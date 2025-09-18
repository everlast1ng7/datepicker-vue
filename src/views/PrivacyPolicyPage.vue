<script lang="ts" setup>
    import PolicyLayout from '@/components/PolicyLayout.vue';
    import HeaderBlock from '@/components/HeaderBlock.vue';
    import FooterBlock from '@/components/FooterBlock.vue';

    const privacySections = [
        {
            title: 'Introduction',
            paragraphs: [
                `At Explorer, we prioritize your privacy. This Privacy Policy outlines the ways in which we collect, use, disclose, and safeguard your personal information when you visit our website, interact with our services, or communicate with us. By using our website, you agree to the practices outlined in this policy.`
            ]
        },
        {
            title: 'Information We Collect',
            paragraphs: [
                `We gather both personal and non-personal information to enhance our services. The types of information we may collect include:`,
                `Personal Information:`,
                `- Name, email address, and contact details (provided through contact forms, newsletter signups, or user accounts)`,
                `- Booking preferences or inquiries submitted via our platform`,
                `Non-Personal Information:`,
                `- Browser type, IP address, device information, and browsing patterns (collected through cookies and analytics tools)`
            ]
        },
        {
            title: 'How We Use Your Information',
            paragraphs: [
                `We use your information to:`,
                `- Respond to your inquiries and provide customer support`,
                `- Process and manage bookings or reservations through our hotel partners`,
                `- Send updates, newsletters, and promotional materials (with your consent)`,
                `- Analyze website performance to improve user experience and content`,
                `- Ensure compliance with legal and regulatory obligations`
            ]
        },
        {
            title: 'Sharing Your Information',
            paragraphs: [
                `We do not sell your personal information. However, we may share your data under the following circumstances:`,
                `- Third-Party Service Providers: To facilitate hotel bookings, payment processing, or email communications`,
                `- Legal Requirements: If required by law, court order, or government regulation`,
                `- Business Transactions: In the case of a merger, acquisition, or sale of assets, your information may be transferred as part of the business operations`
            ]
        },
        {
            title: 'Cookies and Tracking Technologies',
            paragraphs: [
                `We use cookies and similar technologies to:`,
                `- Enhance website functionality and user experience`,
                `- Analyze website traffic and trends using tools like Google Analytics`,
                `- Provide personalized content based on your preferences`,
                `You can manage or disable cookies through your browser settings. However, disabling cookies may impact certain website features.`
            ]
        },
        {
            title: 'Data Security',
            paragraphs: [
                `We take reasonable precautions to protect your personal information from unauthorized access, loss, or misuse, including:`,
                `- Encrypting sensitive data during transmission`,
                `- Using secure servers and firewalls to protect stored data`,
                `- Regular monitoring and updates to guard against potential vulnerabilities`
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
                `To exercise these rights, please contact us at support@explorerwiz.com.`
            ]
        },
        {
            title: 'Third-Party Links',
            paragraphs: [
                `Our website may contain links to third-party sites, including hotel booking platforms. We are not responsible for the privacy practices of these external sites and recommend reviewing their privacy policies before sharing personal information.`
            ]
        },
        {
            title: 'Children’s Privacy',
            paragraphs: [
                `Explorer does not knowingly collect personal information from individuals under the age of 13. If you believe we have unintentionally collected such information, please contact us immediately to have it removed.`
            ]
        },
        {
            title: 'Updates to This Policy',
            paragraphs: [
                `We may update this Privacy Policy periodically to reflect changes in our practices or for legal and regulatory reasons. The updated policy will be posted on this page with the revised effective date.`
            ]
        },
        {
            title: 'Contact Us',
            paragraphs: [
                `If you have questions, concerns, or requests regarding this Privacy Policy, please contact us at:`,
                `Email: info@explorerwiz.com`,
                `We are committed to addressing your concerns and ensuring that your privacy is respected.`
            ]
        }
    ];
</script>

<template>
    <header-block variant="color" logoColor="#F34C3F" listColor="#191919"></header-block>
    <policy-layout title="Privacy Policy" :sections="privacySections"></policy-layout>
    <footer-block></footer-block>
</template>
