import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Target, Users, BarChart3, Zap } from "lucide-react";

export default function AdsDzPlatform() {
  const navigate = useNavigate();

  return (
    <>
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-circle">A</div>
              <h1 className="logo-text">ADS DZ</h1>
            </div>
            <div className="nav-buttons">
              <button onClick={() => navigate('/dashboard')} className="btn-outline">
                لوحة التحكم
              </button>
              <button onClick={() => navigate('/campaing-build')} className="btn-primary">
                إنشاء حملة إعلانية
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="hero">
          <h2 className="hero-title">منصة الإعلانات الجزائرية الأولى</h2>
          <p className="hero-subtitle">
            أنشئ حملاتك الإعلانية بطريقة احترافية وسهلة، تمامًا مثل Facebook Ads Manager.
            نحن نتولى تنفيذ حملتك يدوياً لضمان أفضل النتائج.
          </p>
          <div className="hero-buttons">
            <button onClick={() => navigate('/campaing-build')} className="btn-primary flex items-center">
              <ArrowRight className="ml-2 h-5 w-5" />
              ابدأ حملتك الآن
            </button>
            <button onClick={() => navigate('/dashboard')} className="btn-outline">
              عرض حملاتي
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section className="features">
          <div className="features-container">
            <div className="features-header">
              <h3 className="features-title">لماذا تختار ADS DZ؟</h3>
              <p className="features-subtitle">
                نوفر لك تجربة مشابهة لـ Facebook Ads Manager مع خدمة عملاء مخصصة
              </p>
            </div>

            <div className="features-grid">
              {[{
                icon: <Target className="h-6 w-6 text-blue-600" />,
                title: "استهداف دقيق",
                desc: "حدد جمهورك المستهدف بدقة حسب العمر والاهتمامات والموقع الجغرافي"
              }, {
                icon: <Users className="h-6 w-6 text-blue-600" />,
                title: "واجهة مألوفة",
                desc: "واجهة مشابهة تماماً لـ Facebook Ads Manager لتجربة مستخدم سهلة ومألوفة"
              }, {
                icon: <Zap className="h-6 w-6 text-blue-600" />,
                title: "تنفيذ يدوي",
                desc: "فريقنا المتخصص ينفذ حملتك يدوياً لضمان أفضل النتائج والأداء"
              }, {
                icon: <BarChart3 className="h-6 w-6 text-blue-600" />,
                title: "تقارير مفصلة",
                desc: "احصل على تقارير مفصلة عن أداء حملتك وإحصائيات شاملة"
              }].map(({ icon, title, desc }, i) => (
                <div key={i} className="feature-card">
                  <div className="feature-icon">{icon}</div>
                  <h4 className="feature-title">{title}</h4>
                  <p className="feature-desc">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta">
          <div className="cta-container">
            <h3 className="cta-title">جاهز لبدء حملتك الإعلانية؟</h3>
            <p className="cta-subtitle">
              انضم إلى مئات العملاء الذين حققوا نجاحاً مع منصة ADS DZ
            </p>
            <button onClick={() => navigate('/campaing-build')} className="btn-primary flex items-center">
              <ArrowRight className="ml-2 h-5 w-5 " />
              إنشاء حملة الآن
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-logo">
            <div className="footer-circle">A</div>
            <span className="footer-text">ADS DZ</span>
          </div>
          <p className="footer-copy">منصة الإعلانات الجزائرية الأولى - جميع الحقوق محفوظة © 2024</p>
        </footer>
      </div>

      <style>
        {`
        .container {
          min-height: 100vh;
          background-color: #f9fafb;
        }
        .header {
          border-bottom: 1px solid #e5e7eb;
          background-color: white;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        .header-content {
          max-width: 80rem;
          margin: auto;
          padding: 1.5rem 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo-section {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .logo-circle {
          height: 2rem;
          width: 2rem;
          background-color: #2563eb;
          color: white;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }
        .logo-text {
          font-size: 1.5rem;
          font-weight: bold;
          color: #1f2937;
        }
        .nav-buttons {
          display: flex;
          gap: 1rem;
        }
        .btn-outline {
          border: 1px solid #d1d5db;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          background: white;
        }
        .btn-outline:hover {
          background-color: #f3f4f6;
        }
        .btn-primary {
          background-color: #2563eb;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem
      
        }
        .btn-primary:hover {
          background-color: #1d4ed8;
        }
        .hero {
          padding: 5rem 1rem;
          background: linear-gradient(to bottom right,   #ffffff ,#f3f4f6,#eff6ff);
          text-align: center;
        }
        .hero-title {
          font-size: 3rem;
          font-weight: bold;
          color: #111827;
          margin-bottom: 1.5rem;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: #4b5563;
          max-width: 48rem;
          margin: 0 auto 2rem;
        }
        .hero-buttons {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }
        .features {
          padding: 5rem 1rem;
          background: linear-gradient(to bottom right,#eff6ff,#f3f4f6,#ffffff );

        }
        .features-container {
          max-width: 80rem;
          margin: auto;

        }
        .features-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .features-title {
          font-size: 1.875rem;
          font-weight: bold;
          color: #111827;
        }
        .features-subtitle {
          font-size: 1.125rem;
          color: #4b5563;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .feature-card {
          background-color: white;
          text-align: center;
          padding: 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          transition: box-shadow 0.3s ease;
        }
        .feature-card:hover {
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .feature-icon {
          height: 3rem;
          width: 3rem;
          background-color: #dbeafe;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem;
        }
        .feature-title {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }
        .feature-desc {
          font-size: 0.875rem;
          color: #4b5563;
        }
        .cta {
          padding: 5rem 1rem;
          background-color: #eff6ff;
        }
        .cta-container {
          max-width: 56rem;
          margin: auto;
          display: flex;          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .cta-title {
          font-size: 1.875rem;
          font-weight: bold;
          color: #111827;
          margin-bottom: 1rem;
        }
        .cta-subtitle {
          font-size: 1.125rem;
          color: #4b5563;
          margin-bottom: 2rem;
        }
        .footer {
          border-top: 1px solid #e5e7eb;
          background-color: white;
          padding: 2rem 1rem;
          text-align: center;
        }
        .footer-logo {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }
        .footer-circle {
          height: 1.5rem;
          width: 1.5rem;
          background-color: #2563eb;
          color: white;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.875rem;
          font-weight: bold;
        }
        .footer-text {
          font-size: 1.125rem;
          font-weight: bold;
          color: #1f2937;
        }
        .footer-copy {
          color: #6b7280;
          font-size: 0.875rem;
        }
        `}
      </style>
    </>
  );
}
