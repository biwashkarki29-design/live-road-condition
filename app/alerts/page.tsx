"use client";

import { useState, FormEvent } from 'react';
import { useLanguage } from '../../components/LanguageContext';

const highways = ['Prithvi Highway', 'Arniko Highway', 'BP Highway', 'Siddhartha Highway', 'Tribhuvan Highway', 'Mahendra Highway'];

const translations = {
  en: {
    alerts: 'Alerts',
    routeAlertSubscriptions: 'Route alert subscriptions',
    subscribeDescription: 'Subscribe to highway alerts and get notified when incidents impact your preferred route.',
    subscribeToAlerts: 'Subscribe to SMS and web alerts for this highway.',
    clickToSelect: 'Click to select for subscription',
    subscribedClickToUnsubscribe: '✓ Subscribed - Click to unsubscribe',
    selectedSubscriptions: 'Selected subscriptions',
    highways: 'highways',
    noHighwaysSelected: 'No highways selected yet.',
    subscribeTo: 'Subscribe to',
    getNotified: 'Get notified when incidents affect this route',
    contactMethod: 'Contact Method',
    email: 'Email',
    sms: 'SMS',
    emailAddress: 'Email Address',
    phoneNumber: 'Phone Number',
    subscribe: 'Subscribe',
    subscribing: 'Subscribing...',
    alreadySubscribed: 'Already subscribed to this highway',
    invalidEmail: 'Invalid email format',
    invalidPhone: 'Invalid phone number format',
    subscriptionSuccess: 'Successfully subscribed to',
    alertsVia: 'alerts via',
  },
  ne: {
    alerts: 'सतर्कताहरू',
    routeAlertSubscriptions: 'मार्ग सतर्कता सदस्यताहरू',
    subscribeDescription: 'राजमार्ग सतर्कताहरूमा सदस्यता लिनुहोस् र घटनाहरूले तपाईंको मनपर्ने मार्गलाई असर गर्दा सूचित हुनुहोस्।',
    subscribeToAlerts: 'यो राजमार्गका लागि SMS र वेब सतर्कताहरूमा सदस्यता लिनुहोस्।',
    clickToSelect: 'सदस्यता लागि चयन गर्नुहोस्',
    subscribedClickToUnsubscribe: '✓ सदस्यता लिइयो - सदस्यता रद्द गर्न क्लिक गर्नुहोस्',
    selectedSubscriptions: 'चयन गरिएका सदस्यताहरू',
    highways: 'राजमार्गहरू',
    noHighwaysSelected: 'अहिलेसम्म कुनै राजमार्ग चयन गरिएको छैन।',
    subscribeTo: 'सदस्यता लिनुहोस्',
    getNotified: 'घटनाहरूले यो मार्गलाई असर गर्दा सूचित हुनुहोस्',
    contactMethod: 'सम्पर्क विधि',
    email: 'इमेल',
    sms: 'SMS',
    emailAddress: 'इमेल ठेगाना',
    phoneNumber: 'फोन नम्बर',
    subscribe: 'सदस्यता लिनुहोस्',
    subscribing: 'सदस्यता लिँदै...',
    alreadySubscribed: 'यो राजमार्गमा पहिल्यै सदस्यता लिइएको छ',
    invalidEmail: 'अमान्य इमेल ढाँचा',
    invalidPhone: 'अमान्य फोन नम्बर ढाँचा',
    subscriptionSuccess: 'सफलतापूर्वक सदस्यता लिइयो',
    alertsVia: 'सतर्कताहरू मार्फत',
  },
};

interface SubscriptionModalProps {
  highways: string[];
  onClose: () => void;
  onSubscribe: (contact: string, method: 'email' | 'sms') => void;
  language: 'en' | 'ne';
}

function SubscriptionModal({ highways, onClose, onSubscribe, language }: SubscriptionModalProps) {
  const [contact, setContact] = useState('');
  const [method, setMethod] = useState<'email' | 'sms'>('email');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubscribe(contact, method);
      onClose();
    } catch (error) {
      console.error('Subscription failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="relative mx-4 w-full max-w-md rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-6 shadow-lg" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {translations[language].subscribeTo} {highways.length === 1 ? highways[0] : `${highways.length} ${translations[language].highways}`}
            </h2>
            <p className="mt-1 text-sm text-gray-600">{translations[language].getNotified}</p>
            {highways.length > 1 && (
              <div className="mt-3 p-3 bg-gradient-to-br from-blue-50 to-white rounded-lg">
                <p className="text-sm text-gray-700 font-medium mb-2">{translations[language].selectedSubscriptions}:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  {highways.map(hw => <li key={hw}>• {hw}</li>)}
                </ul>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {translations[language].contactMethod}
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="method"
                    value="email"
                    checked={method === 'email'}
                    onChange={(e) => setMethod(e.target.value as 'email')}
                    className="text-blue-600"
                  />
                  <span className="text-sm text-gray-700">{translations[language].email}</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="method"
                    value="sms"
                    checked={method === 'sms'}
                    onChange={(e) => setMethod(e.target.value as 'sms')}
                    className="text-blue-600"
                  />
                  <span className="text-sm text-gray-700">{translations[language].sms}</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {method === 'email' ? translations[language].emailAddress : translations[language].phoneNumber}
              </label>
              <input
                type={method === 'email' ? 'email' : 'tel'}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={method === 'email' ? 'your@email.com' : '+977 XXX XXX XXXX'}
                className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !contact.trim()}
              className="w-full rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? translations[language].subscribing : translations[language].subscribe}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function AlertsPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [subscriptionModal, setSubscriptionModal] = useState<boolean>(false);
  const { language } = useLanguage();

  const toggleHighway = (highway: string) => {
    setSelected((current: string[]) =>
      current.includes(highway) ? current.filter((item) => item !== highway) : [...current, highway]
    );
  };

  const handleSubscribe = async (contact: string, method: 'email' | 'sms') => {
    // Subscribe to all selected highways
    const promises = selected.map(highway =>
      fetch('/api/alerts/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          highway,
          contact,
          method,
        }),
      })
    );

    try {
      const responses = await Promise.all(promises);
      const failures = responses.filter(r => !r.ok);

      if (failures.length > 0) {
        throw new Error(`${failures.length} subscription(s) failed`);
      }

      // All subscriptions successful - keep the selected highways
      setSubscriptionModal(false);
    } catch (error) {
      console.error('Subscription failed:', error);
      throw error;
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 text-gray-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <section className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-8 shadow-sm">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600">{translations[language].alerts}</p>
            <h1 className="text-3xl font-semibold text-gray-900">{translations[language].routeAlertSubscriptions}</h1>
            <p className="text-gray-600">{translations[language].subscribeDescription}</p>
          </div>

          <div className="mt-8 grid gap-4">
            {highways.map((highway) => (
              <button
                key={highway}
                type="button"
                onClick={() => toggleHighway(highway)}
                className={`w-full rounded-3xl border px-5 py-4 text-left text-sm transition ${
                  selected.includes(highway)
                    ? 'border-blue-500 bg-blue-50 text-blue-900'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <p className="font-semibold">{highway}</p>
                <p className="mt-1 text-gray-600">
                  {selected.includes(highway)
                    ? translations[language].subscribedClickToUnsubscribe
                    : translations[language].clickToSelect
                  }
                </p>
              </button>
            ))}
          </div>

          {selected.length > 0 && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={() => setSubscriptionModal(true)}
                className="rounded-2xl bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                {translations[language].subscribe} {selected.length > 1 ? `to ${selected.length} ${translations[language].highways}` : `to ${selected[0]}`}
              </button>
            </div>
          )}

          <div className="mt-8 rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-5 text-gray-700">
            <p className="text-sm text-gray-600">{translations[language].selectedSubscriptions}</p>
            <p className="mt-3 text-lg font-semibold text-gray-900">{selected.length} {translations[language].highways}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
              {selected.length === 0 ? <li>{translations[language].noHighwaysSelected}</li> : selected.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        {subscriptionModal && (
          <SubscriptionModal
            highways={selected}
            onClose={() => setSubscriptionModal(false)}
            onSubscribe={handleSubscribe}
            language={language}
          />
        )}
      </div>
    </main>
  );
}
