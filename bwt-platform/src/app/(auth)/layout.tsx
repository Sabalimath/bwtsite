export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <a
            href="/"
            className="inline-flex items-center gap-1 font-display text-2xl font-extrabold text-charcoal-900 tracking-tight"
          >
            BWT<span className="text-rose-500">.</span>
          </a>
        </div>

        {/* Contenu de la page d'auth */}
        <div className="bg-white rounded-2xl shadow-3 p-8 border border-neutral-200">
          {children}
        </div>

        {/* Footer minimal */}
        <p className="text-center text-xs text-charcoal-400 mt-6">
          © 2027 Beninese Women In Tech ·{" "}
          <a href="/politique-de-confidentialite" className="underline hover:text-charcoal-600">
            Confidentialité
          </a>
        </p>
      </div>
    </div>
  );
}
