import "./globals.css";

export const metadata = {
  title: "Top Clean | Estética Automotiva e Higienização de Estofados",
  description:
    "Lavação detalhada, polimento, cristalização, insulfilm e higienização de sofás, tapetes, colchões e bancos. Agende pelo WhatsApp.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
