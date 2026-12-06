export default function RegistrationClosedNotice() {
  return (
    <section id="register" className="reg registration-closed">
      <div className="w">
        <article className="registration-closed-card" aria-labelledby="registration-closed-title">
          <div className="registration-closed-icon" aria-hidden="true">
            <svg viewBox="0 0 56 56" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="7" y="11" width="42" height="38" rx="5" />
              <path d="M18 7v9M38 7v9M7 22h42" />
              <rect x="20" y="31" width="16" height="13" rx="3" />
              <path d="M24 31v-3a4 4 0 0 1 8 0v3M28 36v3" />
            </svg>
          </div>
          <div className="registration-closed-copy">
            <h2 id="registration-closed-title">गडकोट स्पर्धा नोंदणी बंद झाली आहे!</h2>
            <p>यंदाच्या गडकोट स्पर्धेसाठी नोंदणीची अंतिम तारीख संपली आहे. त्यामुळे सध्या नवीन नोंदणी स्वीकारली जाणार नाही.</p>
            <p>आपण दाखवलेल्या उत्स्फूर्त प्रतिसादाबद्दल सर्व सहभागींचे मनःपूर्वक आभार!</p>
            <p>पुढील स्पर्धेच्या नोंदणीसाठी आमच्या वेबसाइटला भेट देत राहा.</p>
          </div>
        </article>
      </div>
    </section>
  );
}