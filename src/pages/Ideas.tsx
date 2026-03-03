import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useIdeasStore } from '../store/ideasStore';
import { Heart, Search, Filter } from 'lucide-react';

export default function Ideas() {
  const { t } = useTranslation();
  const { ideas, loading, fetchIdeas, upvote } = useIdeasStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchIdeas();
  }, []);

  const filteredIdeas = ideas.filter((idea) => {
    const matchesSearch = idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      idea.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || idea.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(ideas.map((idea) => idea.category).filter(Boolean))];

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl font-bold text-slate-900">{t('ideas.title')}</h1>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder={t('ideas.search')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-64"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        <Filter size={20} className="text-slate-400 mr-2" />
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-600 border border-slate-300 hover:bg-slate-50'
            }`}
          >
            {category === 'all' ? t('ideas.all') : category}
          </button>
        ))}
      </div>

      {/* Ideas Grid */}
      {filteredIdeas.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-slate-600 text-lg">{t('ideas.empty')}</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredIdeas.map((idea) => (
            <div
              key={idea.id}
              className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {idea.title}
                  </h3>
                  <p className="text-slate-600 mb-4">{idea.description}</p>
                  
                  <div className="flex items-center space-x-4 text-sm text-slate-500">
                    {idea.category && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                        {idea.category}
                      </span>
                    )}
                    {idea.tags.map((tag) => (
                      <span key={tag} className="text-slate-500">#{tag}</span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => upvote(idea.id)}
                  className="flex items-center space-x-2 text-slate-600 hover:text-red-500 transition"
                >
                  <Heart size={24} />
                  <span className="font-medium">{idea.upvotes}</span>
                </button>
              </div>

              <div className="mt-4 flex items-center space-x-3">
                {idea.user.avatar && (
                  <img
                    src={idea.user.avatar}
                    alt={idea.user.name}
                    className="w-8 h-8 rounded-full"
                  />
                )}
                <span className="text-sm text-slate-600">
                  {t('ideas.submittedBy')} {idea.user.name || 'Anonymous'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
