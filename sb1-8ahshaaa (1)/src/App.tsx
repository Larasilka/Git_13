import React, { useState } from 'react';
import { ChevronDown, CheckCircle, Users, Shield, Brain, Target, BarChart3, Edit, Eye, Lock, Star, ArrowRight, Play, Check, X, Menu, Globe, Mail, Phone } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('psychologist');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Песочница проявленности",
      description: "Публикуйте черновики в закрытом кругу 6-8 коллег, получайте безопасный фидбек перед выходом в паблик"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-коуч 24/7",
      description: "Персональные планы, поддерживающие нуджи и преодоление синдрома самозванца"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Этический фильтр",
      description: "Автоматическая проверка на нарушения этических норм и рекомендации по безопасным формулировкам"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "20-минутный ритуал",
      description: "Структурированный процесс от идеи до публикации, исключающий перфекционизм"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Impact Tracker",
      description: "Отслеживание ROI: от поста до лида и записи на консультацию"
    },
    {
      icon: <Edit className="w-8 h-8" />,
      title: "Генерация контента",
      description: "AI-помощь в создании постов, сторис и визуалов с учётом вашего стиля"
    }
  ];

  const personas = {
    psychologist: {
      title: "Психолог-новичок",
      age: "25-35 лет",
      goals: "Первый стабильный доход 100-300k ₽ за 3 месяца",
      pains: "Страх критики, сомнения в компетентности, не знаю как начать"
    },
    coach: {
      title: "Коуч-практик", 
      age: "30-45 лет",
      goals: "Системные публикации, 3-10 лидов в месяц",
      pains: "Перфекционизм, опасения нарушить этические нормы"
    },
    assistant: {
      title: "SMM-ассистент",
      age: "22-32 года", 
      goals: "Поток контента без срыва дедлайнов",
      pains: "Нет голоса клиента, риски этики, сложное согласование"
    }
  };

  const pricingPlans = [
    {
      name: "Free",
      price: "0 ₽",
      period: "/месяц",
      description: "Попробуйте безопасную проявленность",
      features: [
        "1 группа песочницы (до 8 человек)",
        "5 черновиков в месяц",
        "Базовый AI-коуч",
        "Этический фильтр",
        "Экспорт в TG"
      ],
      cta: "Начать бесплатно",
      popular: false
    },
    {
      name: "Pro",
      price: "1 990 ₽",
      period: "/месяц",
      description: "Для активных специалистов",
      features: [
        "Безлимитные группы и черновики",
        "Полный AI-коуч с планами",
        "Генерация контента и визуалов",
        "ImposterShield (карточки компетентности)",
        "Impact Tracker",
        "20-минутный ритуал",
        "Публикация во все каналы"
      ],
      cta: "Выбрать Pro",
      popular: true
    },
    {
      name: "Teams",
      price: "4 990 ₽",
      period: "/месяц",
      description: "Для школ и команд",
      features: [
        "Всё из Pro",
        "Роли (владелец, редактор, куратор)",
        "Управление командой",
        "Корпоративные шаблоны",
        "Расширенная аналитика",
        "Приоритетная поддержка"
      ],
      cta: "Связаться с нами",
      popular: false
    }
  ];

  const faqs = [
    {
      question: "Как обеспечивается конфиденциальность в песочнице?",
      answer: "Все черновики видны только участникам вашей группы (6-8 человек). Мы используем end-to-end шифрование и изоляцию данных между группами. Никто извне не может получить доступ к вашим черновикам."
    },
    {
      question: "Что такое этический фильтр и как он работает?",
      answer: "AI анализирует ваш текст на предмет потенциально рискованных формулировок: диагнозы, обещания 'исцеления', псевдонауку. Система предлагает более безопасные альтернативы, помогая избежать репутационных рисков."
    },
    {
      question: "Можно ли интегрироваться с Instagram и YouTube?",
      answer: "В MVP доступен экспорт контента и подробные инструкции по публикации. Прямые интеграции с IG/YT планируются в следующих версиях в зависимости от ограничений API."
    },
    {
      question: "Как происходит возврат средств?",
      answer: "Мы предоставляем 14-дневный период возврата без вопросов. Если платформа не помогла преодолеть страх проявленности — вернём деньги полностью."
    },
    {
      question: "Подходит ли платформа для начинающих?",
      answer: "Да! AI-коуч специально разработан для новичков. Он проведёт вас от первого черновика до регулярных публикаций, помогая преодолеть страх критики и синдром самозванца."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">SafeCircle</span>
              <span className="text-sm bg-purple-100 text-purple-800 px-2 py-1 rounded-full">v2.0</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-purple-600 transition-colors">Возможности</a>
              <a href="#use-cases" className="text-gray-600 hover:text-purple-600 transition-colors">Для кого</a>
              <a href="#pricing" className="text-gray-600 hover:text-purple-600 transition-colors">Тарифы</a>
              <a href="#faq" className="text-gray-600 hover:text-purple-600 transition-colors">FAQ</a>
              <button className="text-purple-600 hover:text-purple-800 transition-colors">Войти</button>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                Начать бесплатно
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-3 space-y-3">
              <a href="#features" className="block text-gray-600">Возможности</a>
              <a href="#use-cases" className="block text-gray-600">Для кого</a>
              <a href="#pricing" className="block text-gray-600">Тарифы</a>
              <a href="#faq" className="block text-gray-600">FAQ</a>
              <hr className="my-3" />
              <button className="block w-full text-left text-purple-600">Войти</button>
              <button className="block w-full bg-purple-600 text-white px-4 py-2 rounded-lg">
                Начать бесплатно
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Проявляйся <span className="text-purple-600">безопасно</span>.
              <br />
              Публикуй <span className="text-purple-600">уверенно</span>.
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Контент-платформа для психологов и коучей с песочницей проявленности, 
              AI-коучем и этическим фильтром. Преодолейте страх осуждения и синдром самозванца.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
                В песочницу бесплатно
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors">
                <Play className="w-5 h-5" />
                <span>Смотреть как работает</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-72 h-72 bg-gradient-to-br from-purple-200 to-purple-300 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-72 h-72 bg-gradient-to-tr from-slate-200 to-slate-300 rounded-full opacity-20 blur-3xl"></div>
      </section>

      {/* Problem/Solution */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Знакомые <span className="text-red-500">страхи</span>?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-600">"А вдруг меня раскритикуют за этот пост?"</p>
                </div>
                <div className="flex items-start space-x-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-600">"Я недостаточно опытен, чтобы об этом писать"</p>
                </div>
                <div className="flex items-start space-x-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-600">"Перепишу завтра... и завтра... и завтра..."</p>
                </div>
                <div className="flex items-start space-x-3">
                  <X className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-600">"А вдруг нарушу этические нормы?"</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                С SafeCircle — <span className="text-green-500">уверенность</span>
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-600">Сначала покажи коллегам — потом в паблик</p>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-600">AI подтверждает вашу экспертность фактами</p>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-600">20-минутный ритуал — от идеи до публикации</p>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-gray-600">Автоматическая проверка этических норм</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gradient-to-br from-purple-50 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Всё для безопасной проявленности
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Единственная платформа, которая объединяет создание контента с эмоциональной безопасностью
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="text-purple-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Кому подходит SafeCircle
            </h2>
            <p className="text-xl text-gray-600">
              Мы помогаем специалистам на разных этапах карьеры
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 p-1 rounded-xl">
              {Object.entries(personas).map(([key, persona]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === key 
                      ? 'bg-white text-purple-600 shadow-md' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {persona.title}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-slate-50 rounded-2xl p-8 lg:p-12">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {personas[activeTab as keyof typeof personas].title}
              </h3>
              <p className="text-purple-600 font-medium mb-6">
                {personas[activeTab as keyof typeof personas].age}
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="bg-white p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Target className="w-5 h-5 text-green-500 mr-2" />
                    Цели
                  </h4>
                  <p className="text-gray-600">
                    {personas[activeTab as keyof typeof personas].goals}
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
                    Боли
                  </h4>
                  <p className="text-gray-600">
                    {personas[activeTab as keyof typeof personas].pains}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Как это работает
            </h2>
            <p className="text-xl text-gray-600">
              От черновика до публикации за 4 простых шага
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Создайте черновик",
                description: "AI-коуч поможет сформулировать мысли или предложит шаблон",
                icon: <Edit className="w-6 h-6" />
              },
              {
                step: "2", 
                title: "Получите фидбек",
                description: "Коллеги из песочницы дают безопасную обратную связь",
                icon: <Users className="w-6 h-6" />
              },
              {
                step: "3",
                title: "Проверьте этику",
                description: "Автоматический анализ на соответствие профессиональным нормам",
                icon: <Shield className="w-6 h-6" />
              },
              {
                step: "4",
                title: "Опубликуйте",
                description: "Одним кликом во все каналы с отслеживанием результатов",
                icon: <ArrowRight className="w-6 h-6" />
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4 border-2 border-purple-100">
                    <div className="text-purple-600">
                      {item.icon}
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Реальные результаты
            </h2>
            <p className="text-xl text-gray-600">
              Как коллеги преодолели страх проявленности
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Анна Петрова",
                role: "Психолог-практик",
                result: "За 2 месяца: от 0 до 15 лидов в месяц",
                quote: "Песочница помогла побороть страх критики. Теперь публикуюсь 3 раза в неделю и получаю тёплые отклики.",
                avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
              },
              {
                name: "Михаил Соколов", 
                role: "Коуч по карьере",
                result: "Первые 100k ₽ за 3 месяца",
                quote: "Этический фильтр спас от нескольких ошибок. AI-коуч научил структурировать мысли и не залипать в перфекционизме.",
                avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
              },
              {
                name: "Елена Краснова",
                role: "SMM-менеджер",
                result: "Сократила время на пост с 3 часов до 30 минут",
                quote: "Клиенты довольны качеством контента. Больше не боюсь за репутацию — все проверки автоматические.",
                avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-50 to-slate-50 p-8 rounded-2xl">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full mb-4 inline-block">
                  {testimonial.result}
                </div>
                <p className="text-gray-600 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex text-yellow-400 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-gradient-to-br from-slate-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Выберите свой план
            </h2>
            <p className="text-xl text-gray-600">
              Начните бесплатно, масштабируйтесь по мере роста
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`bg-white rounded-2xl shadow-lg overflow-hidden ${plan.popular ? 'ring-2 ring-purple-600 scale-105' : ''}`}>
                {plan.popular && (
                  <div className="bg-purple-600 text-white text-center py-2 text-sm font-medium">
                    Популярный выбор
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                    plan.popular 
                      ? 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg hover:shadow-xl' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}>
                    {plan.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              🔒 14 дней на возврат средств без вопросов
            </p>
            <p className="text-sm text-gray-500">
              Не помогли преодолеть страх проявленности? Вернём деньги полностью.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Частые вопросы
            </h2>
            <p className="text-xl text-gray-600">
              Всё что нужно знать о SafeCircle
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-6 text-left flex justify-between items-center hover:bg-gray-100 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Готовы перестать бояться проявленности?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Присоединяйтесь к сообществу специалистов, которые публикуются уверенно и безопасно
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-all duration-200 shadow-lg">
              Начать бесплатно
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white hover:text-purple-600 transition-all duration-200">
              Записаться на демо
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">SafeCircle</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Платформа безопасной проявленности для психологов и коучей. 
                Преодолейте страх осуждения и публикуйтесь уверенно.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Продукт</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Возможности</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Тарифы</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Интеграции</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Поддержка</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Справка</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Этические нормы</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Условия использования</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 SafeCircle. Все права защищены.
            </p>
            <p className="text-gray-400 text-sm mt-4 md:mt-0">
              Сделано с ❤️ для смелых специалистов
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Missing import for AlertTriangle
function AlertTriangle({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
  );
}

export default App;