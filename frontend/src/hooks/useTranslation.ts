import { useAppStore } from '@/store';
import { translations } from '@/data/translations';

export const useTranslation = () => {
  const language = useAppStore(state => state.language);
  
  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`);
      return key;
    }
    return translation[language];
  };
  
  return { t, language };
};