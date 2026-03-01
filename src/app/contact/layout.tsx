import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact — Vermos',
    description: 'Get in touch with the Vermos team. Suggest a tool, report an issue, or just say hi.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
