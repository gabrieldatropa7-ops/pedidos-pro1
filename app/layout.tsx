import "./globals.css";

export const metadata = {
  title: "Pedidos Pro",
  description: "Sistema de Cardápio Digital",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}