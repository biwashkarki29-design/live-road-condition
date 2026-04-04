"use client";

import { useLanguage } from './LanguageContext';
import { Navbar } from './Navbar';

export function NavbarWrapper() {
  const { language, toggleLanguage } = useLanguage();

  return <Navbar language={language} onLanguageToggle={toggleLanguage} />;
}