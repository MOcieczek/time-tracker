import path from "node:path";
import {
  Document,
  Page,
  View,
  Text,
  Svg,
  Path,
  Image,
  Font,
  StyleSheet,
} from "@react-pdf/renderer";
import { LOGO_VIEWBOX, LOGO_PATHS } from "./logo";
import type { InvoiceLine } from "@/lib/billing";

const FONT_DIR = path.join(process.cwd(), "lib", "invoices", "fonts");
const GRADIENT_PATH = path.join(
  process.cwd(),
  "lib",
  "invoices",
  "assets",
  "footer-gradient.png",
);

Font.register({
  family: "Inter",
  fonts: [
    { src: path.join(FONT_DIR, "Inter-Regular.ttf"), fontWeight: 400 },
    { src: path.join(FONT_DIR, "Inter-Medium.ttf"), fontWeight: 500 },
    { src: path.join(FONT_DIR, "Inter-SemiBold.ttf"), fontWeight: 600 },
    { src: path.join(FONT_DIR, "Inter-Bold.ttf"), fontWeight: 700 },
  ],
});

export type InvoicePdfData = {
  invoiceNumber: number;
  customerNumber: number | null;
  issueDate: string;
  dueDate: string;
  paymentTermsDays: number;
  seller: {
    legalName: string;
    addressLine1: string;
    postalCode: string;
    city: string;
    country: string;
    phone: string | null;
    email: string | null;
    orgNumber: string;
    vatNumber: string;
    bankgiro: string | null;
    iban: string | null;
    bic: string | null;
  };
  buyer: {
    legalName: string;
    contactPerson: string | null;
    orgNumber: string | null;
    addressLine1: string | null;
    postalCode: string | null;
    city: string | null;
    country: string | null;
  };
  currency: string;
  lines: InvoiceLine[];
  subtotal: string;
  vatLabel: string | null;
  vatAmount: string | null;
  total: string;
  vatNote: string | null;
};

const INK = "#1c1c1a";

const PAGE_HEIGHT = 842;
const PAGE_MARGIN_X = 24;
const FOOTER_HEIGHT = Math.round(PAGE_HEIGHT * 0.4);

const styles = StyleSheet.create({
  page: {
    paddingTop: 48,
    paddingLeft: PAGE_MARGIN_X,
    paddingRight: PAGE_MARGIN_X,
    paddingBottom: 48,
    fontSize: 10,
    fontFamily: "Inter",
    color: INK,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 40,
  },
  logo: { width: 104 },

  metaBlock: { marginBottom: 32, flexDirection: "row" },
  metaCol: { width: "50%" },

  metaRow: { flexDirection: "row", marginBottom: 5 },
  metaLabel: { width: 112 },

  buyerLine: { marginBottom: 2 },

  table: { marginTop: 8 },
  tableHeaderRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e8e6e1",
    paddingBottom: 6,
    marginBottom: 6,
  },
  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: "#e8e6e1",
  },
  colDescription: { flex: 3 },
  colQty: { flex: 1, textAlign: "center" },
  colRate: { flex: 1, textAlign: "center" },
  colAmount: { flex: 1.3, textAlign: "right" },

  vatNote: { marginTop: 24 },

  footerBg: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    width: "100%",
    height: FOOTER_HEIGHT,
  },
  footer: {
    position: "absolute",
    bottom: 36,
    left: PAGE_MARGIN_X,
    right: PAGE_MARGIN_X,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerCol: { width: "46%" },
  footerLine: { marginBottom: 3 },
  footerHighlight: { backgroundColor: "#ffdf86" },
});

function MetaRow({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <View style={styles.metaRow}>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text>{value}</Text>
    </View>
  );
}

export function InvoicePdfDocument({ data }: { data: InvoicePdfData }) {
  const buyerCityLine = [data.buyer.postalCode, data.buyer.city]
    .filter(Boolean)
    .join(" ");
  // The name is highlighted, the company form after it isn't.
  const [, sellerName, sellerSuffix] = data.seller.legalName.match(/^(.*?)( AB)?$/) ?? [];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerRow}>
          <Text>Invoice</Text>
          <Svg viewBox={LOGO_VIEWBOX} style={styles.logo}>
            {LOGO_PATHS.map((p, i) => (
              <Path key={i} d={p.d} fill={p.fill} />
            ))}
          </Svg>
        </View>

        <View style={styles.metaBlock}>
          <View style={styles.metaCol}>
            <MetaRow label="Invoice #" value={String(data.invoiceNumber)} />
            <MetaRow
              label="Client #"
              value={
                data.customerNumber != null
                  ? String(data.customerNumber).padStart(3, "0")
                  : null
              }
            />
            <MetaRow label="Invoice date" value={data.issueDate} />
            <MetaRow
              label="Terms of payment"
              value={`${data.paymentTermsDays} days`}
            />
            <MetaRow label="Due date" value={data.dueDate} />
          </View>
          <View style={styles.metaCol}>
            {data.buyer.contactPerson ? (
              <Text style={styles.buyerLine}>{data.buyer.contactPerson}</Text>
            ) : null}
            <Text style={styles.buyerLine}>{data.buyer.legalName}</Text>
            {data.buyer.orgNumber ? (
              <Text style={styles.buyerLine}>{data.buyer.orgNumber}</Text>
            ) : null}
            {data.buyer.addressLine1 ? (
              <Text style={styles.buyerLine}>{data.buyer.addressLine1}</Text>
            ) : null}
            {buyerCityLine ? (
              <Text style={styles.buyerLine}>{buyerCityLine}</Text>
            ) : null}
            {data.buyer.country ? (
              <Text style={styles.buyerLine}>{data.buyer.country}</Text>
            ) : null}
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeaderRow}>
            <Text style={styles.colDescription}></Text>
            <Text style={styles.colQty}>Hours</Text>
            <Text style={styles.colRate}>à</Text>
            <Text style={styles.colAmount}>Total</Text>
          </View>
          {data.lines.map((line, i) => (
            <View key={i} style={styles.tableRow}>
              <Text style={styles.colDescription}>{line.description}</Text>
              <Text style={styles.colQty}>{line.quantity ?? ""}</Text>
              <Text style={styles.colRate}>{line.unitPrice ?? ""}</Text>
              <Text style={styles.colAmount}>{line.amount}</Text>
            </View>
          ))}

          <View style={styles.tableRow}>
            <Text style={styles.colDescription}>Excl. VAT</Text>
            <Text style={styles.colQty}></Text>
            <Text style={styles.colRate}></Text>
            <Text style={styles.colAmount}>{data.subtotal}</Text>
          </View>
          {data.vatLabel ? (
            <View style={styles.tableRow}>
              <Text style={styles.colDescription}>{data.vatLabel}</Text>
              <Text style={styles.colQty}></Text>
              <Text style={styles.colRate}></Text>
              <Text style={styles.colAmount}>{data.vatAmount}</Text>
            </View>
          ) : null}
          <View style={styles.tableRow}>
            <Text style={styles.colDescription}>Due payment</Text>
            <Text style={styles.colQty}></Text>
            <Text style={styles.colRate}></Text>
            <Text style={styles.colAmount}>{data.total}</Text>
          </View>
        </View>

        {data.vatNote ? <Text style={styles.vatNote}>{data.vatNote}</Text> : null}

        {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf's Image has no alt prop; this is a decorative PDF background */}
        <Image src={GRADIENT_PATH} style={styles.footerBg} fixed />
        <View style={styles.footer} fixed>
          <View style={styles.footerCol}>
            <Text style={styles.footerLine}>
              <Text style={styles.footerHighlight}>{sellerName}</Text>
              {sellerSuffix}
            </Text>
            <Text style={styles.footerLine}>{data.seller.addressLine1}</Text>
            <Text style={styles.footerLine}>
              {data.seller.postalCode} {data.seller.city}
            </Text>
            <Text style={styles.footerLine}>{data.seller.country}</Text>
            {data.seller.phone ? (
              <Text style={styles.footerLine}>{data.seller.phone}</Text>
            ) : null}
            {data.seller.email ? (
              <Text style={styles.footerLine}>{data.seller.email}</Text>
            ) : null}
          </View>
          <View style={styles.footerCol}>
            {data.seller.bankgiro ? (
              <Text style={styles.footerLine}>Bankgiro {data.seller.bankgiro}</Text>
            ) : null}
            {data.seller.bic ? (
              <Text style={styles.footerLine}>SWIFT-BIC {data.seller.bic}</Text>
            ) : null}
            {data.seller.iban ? (
              <Text style={styles.footerLine}>IBAN {data.seller.iban}</Text>
            ) : null}
            <Text style={styles.footerLine}>Org.nr {data.seller.orgNumber}</Text>
            <Text style={styles.footerLine}>VAT nr {data.seller.vatNumber}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
