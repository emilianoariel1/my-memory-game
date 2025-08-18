import { useTranslation } from 'react-i18next';
import './LangSwitch.css'

export default function LangSwitch({ src }) {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <img className="langButton" onClick={toggleLanguage} src={src}/>
  )
}

