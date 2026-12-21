import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
} from "@react-email/components";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { ContactSubmission } from "@/lib/contact/schema";

type Props = Pick<ContactSubmission, "name" | "email" | "reason" | "message"> & {
  locale: Locale;
};

const pageStyle = {
  backgroundColor: "#f7f6f2",
  color: "#141413",
  fontFamily: "Arial, sans-serif",
  margin: 0,
  padding: "32px 16px",
};

const containerStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #dedad2",
  margin: "0 auto",
  maxWidth: "600px",
  padding: "28px",
};

const headingStyle = {
  fontSize: "24px",
  fontWeight: 600,
  lineHeight: "1.3",
  margin: "0 0 24px",
};

const textStyle = {
  fontSize: "15px",
  lineHeight: "1.6",
  margin: "0 0 14px",
  overflowWrap: "anywhere" as const,
};

export function ContactNotificationEmail({
  locale,
  name,
  email,
  reason,
  message,
}: Props) {
  const copy = getDictionary(locale).contact;
  const reasonLabel = reason ? copy.reasons[reason] : copy.reasonNotSpecified;

  return (
    <Html lang={locale} dir="ltr">
      <Head>
        <title>{copy.notificationSubject}</title>
      </Head>
      <Body style={pageStyle}>
        <Preview lang={locale} dir="ltr">{copy.notificationPreview}</Preview>
        <Container lang={locale} dir="ltr" style={containerStyle}>
          <Heading as="h1" style={headingStyle}>
            {copy.notificationTitle}
          </Heading>
          <Text style={textStyle}>
            <strong>{copy.nameLabel}:</strong> {name}
          </Text>
          <Text style={textStyle}>
            <strong>{copy.emailLabel}:</strong> {email}
          </Text>
          <Text style={textStyle}>
            <strong>{copy.reasonLabel}:</strong> {reasonLabel}
          </Text>
          <Text style={{ ...textStyle, whiteSpace: "pre-wrap" }}>
            <strong>{copy.messageLabel}:</strong>
            <br />
            {message}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
