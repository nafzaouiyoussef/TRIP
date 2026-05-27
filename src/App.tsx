/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Overview } from './components/Overview';
import { Itinerary } from './components/Itinerary';
import { Areas } from './components/Areas';
import { Hotels } from './components/Hotels';
import { Logistics } from './components/Logistics';
import { Budget } from './components/Budget';
import { RealTalk } from './components/RealTalk';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-sand text-teal-dark font-sans selection:bg-coral/30 relative md:border-8 md:border-teal-dark overflow-x-hidden">
      <div className="noise-overlay"></div>
      <Navigation />
      <main>
        <Hero />
        <Overview />
        <Itinerary />
        <Areas />
        <Hotels />
        <Logistics />
        <Budget />
        <RealTalk />
      </main>
      <Footer />
    </div>
  );
}
