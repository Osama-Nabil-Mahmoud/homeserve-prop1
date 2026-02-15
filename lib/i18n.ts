export type Language = 'ar' | 'en';

export interface Translations {
  nav: {
    home: string;
    services: string;
    pricing: string;
    about: string;
    contact: string;
    bookNow: string;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats_customers: string;
    stats_rating: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: {
      plumbing: { title: string; desc: string };
      electrical: { title: string; desc: string };
      cleaning: { title: string; desc: string };
      ac: { title: string; desc: string };
      carpentry: { title: string; desc: string };
      painting: { title: string; desc: string };
    };
  };
  booking: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      phone: string;
      service: string;
      date: string;
      submit: string;
      submitting: string;
      success: string;
    };
  };
  pricing: {
    title: string;
    startFrom: string;
    currency: string;
  };
  footer: {
    rights: string;
    downloadApp: string;
  };
}

export const translations: Record<Language, Translations> = {
  ar: {
    nav: {
      home: "الرئيسية",
      services: "خدماتنا",
      pricing: "الأسعار",
      about: "من نحن",
      contact: "اتصل بنا",
      bookNow: "احجز الآن",
    },
    hero: {
      title: "خدمات صيانة منزلية محترفة بضغطة زر",
      subtitle: "سباكة، كهرباء، تكييف، ونظافة. فنيين محترفين، أسعار شفافة، وضمان على الخدمة.",
      ctaPrimary: "اطلب فني الآن",
      ctaSecondary: "حمل التطبيق",
      stats_customers: "+١٠,٠٠٠ عميل سعيد",
      stats_rating: "٤.٩/٥ تقييم عام",
    },
    services: {
      title: "خدماتنا المتميزة",
      subtitle: "كل ما يحتاجه منزلك في مكان واحد",
      items: {
        plumbing: { title: "سباكة", desc: "صيانة وتأسيس سباكة، تسليك مجاري، وتركيب أطقم صحية." },
        electrical: { title: "كهرباء", desc: "إصلاح أعطال، تركيب إضاءة، وتأسيس شبكات كهربائية." },
        cleaning: { title: "نظافة", desc: "نظافة شاملة للمنازل، تنظيف سجاد، ومكافحة حشرات." },
        ac: { title: "تكييف", desc: "صيانة، تنظيف، وشحن فريون لجميع أنواع المكيفات." },
        carpentry: { title: "نجارة", desc: "فك وتركيب أثاث، صيانة أبواب وشبابيك، ومطابخ." },
        painting: { title: "دهانات", desc: "دهانات داخلية وخارجية بأحدث الديكورات والألوان." },
      },
    },
    booking: {
      title: "احجز خدمتك",
      subtitle: "املأ البيانات وسنتواصل معك فوراً",
      form: {
        name: "الاسم بالكامل",
        phone: "رقم الهاتف",
        service: "نوع الخدمة",
        date: "الموعد المناسب",
        submit: "تأكيد الحجز",
        submitting: "جاري الإرسال...",
        success: "تم استلام طلبك بنجاح! سنتصل بك قريباً.",
      },
    },
    pricing: {
      title: "أسعار تبدأ من",
      startFrom: "بداية من",
      currency: "ج.م",
    },
    footer: {
      rights: "جميع الحقوق محفوظة © ٢٠٢٤ هوم سيرف برو",
      downloadApp: "حمل التطبيق",
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      pricing: "Pricing",
      about: "About",
      contact: "Contact",
      bookNow: "Book Now",
    },
    hero: {
      title: "Professional Home Services at Your Fingertips",
      subtitle: "Plumbing, Electrical, HVAC, and Cleaning. Expert technicians, transparent pricing, and service warranty.",
      ctaPrimary: "Book a Technician",
      ctaSecondary: "Download App",
      stats_customers: "+10k Happy Customers",
      stats_rating: "4.9/5 Average Rating",
    },
    services: {
      title: "Our Premium Services",
      subtitle: "Everything your home needs in one place",
      items: {
        plumbing: { title: "Plumbing", desc: "Maintenance, installation, drain cleaning, and fixtures." },
        electrical: { title: "Electrical", desc: "Fault repair, lighting installation, and wiring." },
        cleaning: { title: "Cleaning", desc: "Deep home cleaning, carpets, and pest control." },
        ac: { title: "HVAC / AC", desc: "Maintenance, cleaning, and freon charging for all AC types." },
        carpentry: { title: "Carpentry", desc: "Furniture assembly, door/window repair, and kitchens." },
        painting: { title: "Painting", desc: "Interior and exterior painting with modern finishes." },
      },
    },
    booking: {
      title: "Book Your Service",
      subtitle: "Fill the details and we will contact you immediately",
      form: {
        name: "Full Name",
        phone: "Phone Number",
        service: "Service Type",
        date: "Preferred Date",
        submit: "Confirm Booking",
        submitting: "Sending...",
        success: "Request received! We will call you shortly.",
      },
    },
    pricing: {
      title: "Pricing Starts From",
      startFrom: "Starts from",
      currency: "EGP",
    },
    footer: {
      rights: "All rights reserved © 2024 HomeServe Pro",
      downloadApp: "Download App",
    },
  },
};