
export const translations = {
    en: {
        title: 'LOVE AROUND THE WORLD',
        subtitle: 'One feeling. Every language.',
        scatter: 'SCATTER',
        assemble: 'ASSEMBLE',
        pause: 'PAUSE ROTATION',
        resume: 'RESUME ROTATION',
        loading: 'LOADING THE WORLD...',
        countries: 'COUNTRIES',
        languages: 'LANGUAGES'
    },

    ar: {
        title: 'الحب حول العالم',
        subtitle: 'شعور واحد بكل اللغات',
        scatter: 'تقريب',
        assemble: 'إبعاد',
        pause: 'إيقاف الدوران',
        resume: 'استكمال الدوران',
        loading: 'جاري تحميل العالم...',
        countries: 'الدول',
        languages: 'اللغات'
    }
};

export const defaultLanguage = 'en';

export function getTranslations(language = defaultLanguage) {
    return translations[language] || translations[defaultLanguage];
}
