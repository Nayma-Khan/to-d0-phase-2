// frontend/src/app/layout.tsx
import './globals.css'; // Assuming a globals.css exists or will be created

export const metadata = {
  title: 'Task Manager App',
  description: 'A simple task management application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
