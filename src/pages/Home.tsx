import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Lightbulb, Share2, Code2 } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16 md:py-24">
        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
          {t('home.hero.title')}
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
          {t('home.hero.subtitle')}
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            to="/ideas"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
          >
            {t('home.hero.cta')}
            <ArrowRight className="ml-2" size={20} />
          </Link>
          <Link
            to="/submit"
            className="inline-flex items-center px-6 py-3 bg-white text-slate-900 rounded-lg border border-slate-300 hover:bg-slate-50 transition font-medium"
          >
            {t('home.hero.submit')}
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
            <Lightbulb className="text-blue-600" size={24} />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            {t('home.features.discover.title')}
          </h3>
          <p className="text-slate-600">
            {t('home.features.discover.desc')}
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
            <Share2 className="text-green-600" size={24} />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            {t('home.features.share.title')}
          </h3>
          <p className="text-slate-600">
            {t('home.features.share.desc')}
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
            <Code2 className="text-purple-600" size={24} />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            {t('home.features.build.title')}
          </h3>
          <p className="text-slate-600">
            {t('home.features.build.desc')}
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          {t('home.hero.title')}
        </h2>
        <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
          {t('app.tagline')}
        </p>
        <Link
          to="/ideas"
          className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition font-semibold"
        >
          {t('home.hero.cta')}
          <ArrowRight className="ml-2" size={20} />
        </Link>
      </section>
    </div>
  );
}
