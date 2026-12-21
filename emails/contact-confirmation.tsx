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

type Props = {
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

export function ContactConfirmationEmail({ locale }: Props) {
  const copy = getDictionary(locale).contact;

  return (
    <Html lang={locale} dir="ltr">
      <Head>
        <title>{copy.confirmationSubject}</title>
      </Head>
      <Body style={pageStyle}>
        <Preview lang={locale} dir="ltr">{copy.confirmationPreview}</Preview>
        <Container lang={locale} dir="ltr" style={containerStyle}>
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
          <Text style={{ fontSize: "15px", lineHeight: "1.6", margin: 0 }}>
            {copy.confirmationBody}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
