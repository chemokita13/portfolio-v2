import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { site } from "@/lib/site";

type Props = {
  locale: Locale;
  name: string;
  reasonLabel: string;
  reason?: string;
};

const pageStyle = {
  backgroundColor: "#eef4fa",
  color: "#141413",
  fontFamily: "Arial, sans-serif",
  margin: 0,
  padding: "32px 16px",
};

const containerStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #d5e0ea",
  borderRadius: "6px",
  margin: "0 auto",
  maxWidth: "600px",
  padding: "32px",
};

const textStyle = {
  fontSize: "15px",
  lineHeight: "1.65",
  margin: "0 0 16px",
};

const linkStyle = {
  color: "#0f4c81",
  fontSize: "14px",
  fontWeight: 600,
  textDecoration: "underline",
};

export function ContactConfirmationEmail({
  locale,
  name,
  reason,
  reasonLabel,
}: Props) {
  const copy = getDictionary(locale).contact;

  return (
    <Html lang={locale} dir="ltr">
      <Head>
        <title>{copy.confirmationSubject}</title>
      </Head>
      <Body lang={locale} dir="ltr" style={pageStyle}>
        <Preview lang={locale} dir="ltr">
          {copy.confirmationPreview}
        </Preview>
        <Container lang={locale} dir="ltr" style={containerStyle}>
          <Section
            style={{
              backgroundColor: "#0f4c81",
              borderRadius: "4px",
              margin: "0 0 24px",
              padding: "10px 14px",
            }}
          >
            <Text
              style={{
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.04em",
                lineHeight: "1.4",
                margin: 0,
              }}
            >
              jmpahino.dev
            </Text>
          </Section>
          <Heading
            as="h1"
            style={{
              fontSize: "24px",
              fontWeight: 600,
              lineHeight: "1.3",
              margin: "0 0 18px",
            }}
          >
            {copy.confirmationTitle}
          </Heading>
          <Text style={textStyle}>
            {copy.confirmationGreeting} {name},
          </Text>
          <Text style={textStyle}>{copy.confirmationBody}</Text>
          {reason ? (
            <Text
              style={{
                ...textStyle,
                borderLeft: "3px solid #0f4c81",
                paddingLeft: "12px",
              }}
            >
              <strong>{reasonLabel}:</strong> {reason}
            </Text>
          ) : null}
          <Text style={{ ...textStyle, marginTop: "24px" }}>
            {copy.confirmationFooter}
          </Text>
          <Section
            style={{
              borderTop: "1px solid #d5e0ea",
              marginTop: "24px",
              paddingTop: "18px",
            }}
          >
            <Link href={site.github} style={linkStyle}>
              GitHub
            </Link>
            <Text
              style={{
                color: "#5b6570",
                display: "inline",
                margin: "0 10px",
              }}
            >
              ·
            </Text>
            <Link href={site.linkedin} style={linkStyle}>
              LinkedIn
            </Link>
            <Text
              style={{
                color: "#5b6570",
                display: "inline",
                margin: "0 10px",
              }}
            >
              ·
            </Text>
            <Link href={site.url} style={linkStyle}>
              {copy.confirmationWebsiteLink}
            </Link>
          </Section>
          <Text
            style={{
              color: "#5b6570",
              fontSize: "12px",
              lineHeight: "1.5",
              margin: "22px 0 0",
            }}
          >
            {site.email}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
