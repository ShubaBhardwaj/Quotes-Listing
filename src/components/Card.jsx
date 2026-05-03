import React from 'react';

const Card = ({ content, author, authorSlug, tags }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 ease-in-out border border-slate-100 p-8 flex flex-col justify-between group transform hover:-translate-y-1 relative overflow-hidden h-full">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-50 group-hover:bg-purple-200 group-hover:opacity-70 transition-all duration-500 z-0"></div>
      
      <div className="relative z-10">
        <svg
          className="w-8 h-8 text-indigo-300 mb-6 opacity-70 group-hover:text-indigo-500 transition-colors duration-300"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>

        <p className="text-xl font-medium text-slate-800 leading-relaxed mb-8">
          "{content}"
        </p>
      </div>

      <div className="mt-auto relative z-10">
        <div className="flex flex-wrap gap-2 mb-6">
          {tags && tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-semibold rounded-full tracking-wide uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-inner flex-shrink-0">
            {author.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">{author}</h3>
            <p className="text-sm text-slate-500 font-medium">@{authorSlug}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
