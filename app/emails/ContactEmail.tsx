import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
  Hr,
} from "@react-email/components";

interface ContactEmailProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

export const ContactEmail = ({
  firstName,
  lastName,
  email,
  phone,
  message,
}: ContactEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>New Inquiry — CNN Urban Villa</Preview>

      <Tailwind>
        <Body className="bg-[#141414] font-sans px-4 py-10">
          <Container className="mx-auto max-w-[520px] bg-[#1c1c1c] rounded-2xl p-8 border border-white/10">
            
            {/* Header */}
            <Section className="mb-6">
              <Text className="text-xs uppercase tracking-[0.2em] text-[#ff790a] mb-2">
                New Client Inquiry
              </Text>

              <Heading className="text-white text-[24px] font-semibold leading-tight">
                CNN Urban Villa
              </Heading>
            </Section>

            <Hr className="border-white/10 my-6" />

            {/* Client Info */}
            <Section className="space-y-4">
              <Text className="text-white text-sm">
                <span className="text-[#888]">Name:</span>{" "}
                {firstName} {lastName}
              </Text>

              <Text className="text-white text-sm">
                <span className="text-[#888]">Email:</span>{" "}
                {email}
              </Text>

              <Text className="text-white text-sm">
                <span className="text-[#888]">Phone:</span>{" "}
                {phone}
              </Text>
            </Section>

            <Hr className="border-white/10 my-6" />

            {/* Message */}
            <Section>
              <Text className="text-[#888] text-sm mb-2">Message:</Text>

              <Text className="text-white text-sm leading-relaxed bg-[#141414] p-4 rounded-lg border border-white/5">
                {message || "No message provided."}
              </Text>
            </Section>

            <Hr className="border-white/10 my-6" />

            {/* Footer */}
            <Section>
              <Text className="text-[12px] text-[#666]">
                This inquiry was submitted via the CNN Urban Villa website.
              </Text>
            </Section>

          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default ContactEmail;