import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" />
      <section className="flex min-h-[70vh] items-center justify-center bg-slate-50 pt-20">
        <div className="text-center px-6">
          <p className="font-display text-6xl font-extrabold text-royal">404</p>
          <h1 className="mt-3 font-display text-2xl font-bold text-navy">Page Not Found</h1>
          <p className="mt-2 text-sm text-slate-600">
            The page you are looking for may have moved or does not exist.
          </p>
          <Link to="/" className="btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" /> Return to Home
          </Link>
        </div>
      </section>
    </>
  );
}
