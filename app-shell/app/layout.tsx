export const metadata = {
  title: 'Presales Orchestrator',
  description: 'Sprint 2 backend foundation',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
