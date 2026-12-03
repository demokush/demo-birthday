import { useState } from "react";
import { Laugh, RefreshCw, Sparkles } from "lucide-react";

const JOKES = [
  
  "फोटो खींचे के टाइम श्रेया के एक ही डिमांड रहेला...\nएगो अउर ले लऽ, एह में हमार चेहरा ठीक नइखे आइल' — आ अइसे करते-करते 200 फोटो हो जाला!",
  "आज श्रेया के बर्थडे स्पेशल वर्कआउट का ह? पूरा घर के झाड़ू, पोछा, आ पहाड़ जइसन बर्तन धोवल — एकदम फ्री जिम सब्सक्रिप्शन!",
  "Why is Shreya's alarm clock the bravest device in her house? Because it gets slapped five times every morning and still tries again tomorrow!",
  "What is Shreya's biggest enemy in Hindi pronunciation? The letter 'स' — even 'सुबह का सूरज' comes out as 'शुबह का शूरज'!",
  "Ek saal aur bada ho gayi Shreya, par 'bas 5 minute mein ready ho rahi hoon' wala dialogue aaj bhi permanent hai!",
  "भगवान ने श्रेया को बनाते वक्त सब कुछ दिया...बस एक नमक नापने का चम्मच देना भूल गए!🙄",
  "Jayiye aaj enjoy kijiye apna din — bas return gift mein 'thank you' bol ke mat nikal jaana!"
];

export default function ComedyCorner() {
  const [jokeIndex, setJokeIndex] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const showNextJoke = () => {
    setJokeIndex((prev) => (prev + 1) % JOKES.length);
    setAnimKey((prev) => prev + 1);
  };

  return (
    <section className="section comedy-section" id="comedy">
      <div className="section-heading">
        <p className="eyebrow">
          <Sparkles size={14} /> HASI MAZAAK SPECIAL
        </p>
        <h2>Shreya&apos;s Comedy Corner 😂</h2>
        <p>Thoda sa Hinglish &amp; Bhojpuri tadka, kyunki birthday bina hasi ke adhoora hai!</p>
      </div>

      <div className="comedy-card">
        <div className="comedy-badge">
          <Laugh size={22} />
          <span>
            Joke #{jokeIndex + 1} of {JOKES.length}
          </span>
        </div>

        <blockquote key={animKey} className="joke-display">
          &ldquo;{JOKES[jokeIndex]}&rdquo;
        </blockquote>

        <button type="button" className="primary-button" onClick={showNextJoke}>
          <RefreshCw size={16} /> Tell Me Another Joke
        </button>
      </div>
    </section>
  );
}