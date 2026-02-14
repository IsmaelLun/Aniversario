import React, { useState, useEffect } from 'react';

export default function ValentineExperience() {
  const [phase, setPhase] = useState('intro');
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [letterVisible, setLetterVisible] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState([]);

  // ============== PERSONALIZA AQUÍ TUS DATOS ==============
  
  const questions = [
    {
      question: "¿Dónde fue nuestra primera cita?",
      options: ["En el cine", "En un parque", "En tu casa", "En algun centro comercial"],
      correct: 2,
      hint: "Donde por primera vez hablamos de nosotros y empezamos a conocernos"
    },
    {
      question: "¿Qué fue el primer regalo que te di?",
      options: ["Un dibujo", "Una flor", "Una cola", "Una carta"],
      correct: 3,
      hint: "Un regalito para la niña mas hermosa en su dia"
    },
    {
      question: "¿Qué frase te digo más seguido?",
      options: ["Te amo", "Eres increíble", "¿Ya comiste?", "Te extraño"],
      correct: 1,
      hint: "La que talvez ya te aburre escuchar jajaja"
    },
    {
      question: "¿Cúal es nuestra canción?",
      options: ["Pareja del año", "her", "Beso", "WELTiTA"],
      correct: 4,
      hint: "La que un dia escuchamos y nos conecto"
    },
    {
      question: "¿Te acuerdas cuando hablamos a solas por primera vez?",
      options: ["En tu casa", "En el colegio", "En el parquecito ", "En mi casa"],
      correct: 3,
      hint: "La primera vez que llegue tarde jajaja y ahora que no quiero despegarme"
    }
  ];

  const timelineEvents = [
    {
      title: "Primera Cita",
      date: "Noviembre 2024",
      description: "El día que todo comenzó donde mi corazon se dio cuenta que no solo en los cuentos los sueños se hacen realidad donde el amor no es falso ni una teoria te tenia enfrente tenia al amor de mi vida entera.",
      emoji: "☕",
      color: "from-pink-400 to-rose-500"
    },
    {
      title: "Primera Vez que pense en darte un beso",
      date: "Diciembre 2024",
      description: "Siempre pense que robar un beso era algo desesperado hasta que me toco a mi, ese momento de duda y nervios llegando a mi corazon sobre si me rechazarias y que haria si eso pasaba pero el dia llego lo intente y aqui sigues dando besitos en toda la carita te amo.",
      emoji: "💝",
      color: "from-orange-400 to-pink-500"
    },
    {
      title: "Primer sal valentin contigo",
      date: "Febrero 2025",
      description: "Estaba nervioso no sabia que darte pero simpre te escucho y queria darte cosas que te gustaran y que significaran mucho para ti por eso me fui y busque un peluche de Sticht no importaba gastarme todo solo que fueras feliz al verlo y que recordaras siempre ese dia.",
      emoji: "☁️",
      color: "from-blue-400 to-purple-500"
    },
    {
      title: "La primera vez que fui al cine contigo",
      date: "Mayo 2025",
      description: "No sabia lo divertido que seria salir contigo y aunque te enojaste conmigo no me arrepiento de poder haberte llevado y comprarte esa hamburguesa y ese pastelito jajaja estaba deliciosa la mejor que eh probado pero sabes me gusto tomarte esas fotitos mientras mirabamos los juguetes bueno no era el lugar eras tu la que hace especial cualquier lugar.",
      emoji: "🍿",
      color: "from-green-400 to-teal-500"
    },
    {
      title: "Estoy orgulloso de ti",
      date: "Noviembre 2025",
      description: "Para mi fue muy importante verte cumplir tu meta yo se que en todo el año dudaste de ti pero lograste lo que muchos no y solo eso ya te hace mejor a muchos conseguiste tu titulo y aunque pienses que no es importante pero lo es ya que no solo es un papel es la muestra de que superaste un desafio de muchos que tendras y si puedo estar acompañandote en ellos sere muy feliz.",
      emoji: "🎓",
      color: "from-indigo-400 to-purple-600"
    },
    {
      title: "Hoy y Siempre",
      date: "Febrero 2025",
      description: "Cada dia contigo es como revivir todo el amor que tengo hacia ti no importa que hagamos para mi es especial y no importa que pase pero lo disfrutare como cualquier cosa porque como dije antes no importa el lugar si o que tu estes conmigo tu eres la clave para que todo un lugar sea fantastico y lleno de energia tu eres todo para mi.",
      emoji: "💝",
      color: "from-pink-500 to-red-500"
    }
  ];

  const finalLetter = `Mi amor,

Si estás leyendo esto, significa que completaste nuestro pequeño viaje juntos. Cada pregunta, cada momento juntos todo me recuerda por qué te amo tanto.

No necesitamos grandes aventuras para ser felices. Nuestros momentos más especiales han sido los más simples: reirnos de nosotros mismos, tus risas cuando competimos y jugamos, la forma en que me miras cuando crees que no me doy cuenta esos ojitos que adoro esos que nunca quiero que dejen de verme por el resto de nuestra vida,.

Has convertido mis dias en algo increible algo que jamas crei que podria pasar. Has hecho que cada día valga la pena porque tu lo vales, vales cada dia, cada hora, cada centavo, tu vales cada segundo tu eres todo.

Estos años juntos han sido solo el comienzo. Quiero mil dias mas a tu lado, mil mensajitos de amor, chistes o enojos pero sobre todo mil formas nuevas de demostrarte cuánto significas para mí a no puedo verte como antes ya que ya no eres solo especial eres una pieza clave en mi vida y yo estoy seguro que eres mi motor de vivir.

Gracias por ser mi lugar seguro, mi apoyo, mi todo.

Feliz Aniversario, mi amor, solo quiero que sepas que no hay mejor lugar que estar contigo puedo estar loco pero yo pasaria el resto de mi vida solo viendote a los ojos y jamas me cansaria.

Te amo más de lo que las palabras pueden expresar no hay forma posible de decirtelo talvez ni dando mi vida por ti podria demostrarlo pero yo daria todo de mi si necesitaras mi sangre te daria toda la que tengo te daria mis ojos con tal de que pueds ver como yo te veo y te daria mi corazon para que sientas lo que me haces sentir.

Para siempre tuyo,
[Ismael Luna]`;

  // ============== FIN DE PERSONALIZACIÓN ==============

  useEffect(() => {
    if (phase === 'intro') {
      const initialHearts = Array.from({ length: 35 }, (_, i) => ({
        id: `initial-${i}`,
        left: Math.random() * 100,
        size: 20 + Math.random() * 30,
        delay: Math.random() * 5,
        duration: 8 + Math.random() * 7,
        opacity: 0.4 + Math.random() * 0.4
      }));
      setFloatingHearts(initialHearts);

      const interval = setInterval(() => {
        const newHeart = {
          id: `dynamic-${Date.now()}`,
          left: Math.random() * 100,
          size: 20 + Math.random() * 30,
          delay: 0,
          duration: 8 + Math.random() * 7,
          opacity: 0.4 + Math.random() * 0.4
        };
        setFloatingHearts(prev => [...prev.slice(-34), newHeart]);
      }, 600);

      return () => clearInterval(interval);
    }
  }, [phase]);

  const handleAnswer = (index) => {
    setSelectedAnswer(index);
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setTimeout(() => setPhase('timeline'), 1000);
      }
    }, 1500);
  };

  useEffect(() => {
    if (phase === 'timeline') {
      const timer = setInterval(() => {
        setTimelineProgress(prev => {
          if (prev >= timelineEvents.length - 1) {
            clearInterval(timer);
            setTimeout(() => setPhase('letter'), 2000);
            return prev;
          }
          return prev + 1;
        });
      }, 2000);
      return () => clearInterval(timer);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === 'letter') {
      setTimeout(() => setLetterVisible(true), 500);
    }
  }, [phase]);

  if (phase === 'intro') {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom right, #ffe4e6, #fce7f3, #f3e8ff)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');
          
          body, html {
            overflow-x: hidden;
            margin: 0;
            padding: 0;
          }

          @keyframes heartFloat {
            0% { 
              transform: translateY(110vh) rotate(0deg);
              opacity: 0;
            }
            10% {
              opacity: 1;
            }
            50% {
              transform: translateY(50vh) rotate(180deg);
            }
            90% {
              opacity: 1;
            }
            100% { 
              transform: translateY(-10vh) rotate(360deg);
              opacity: 0;
            }
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          
          .heart-float {
            animation: heartFloat linear infinite;
            font-family: 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif;
          }
          
          .font-serif { font-family: 'Playfair Display', serif; }
          .font-body { font-family: 'Crimson Text', serif; }

          .main-heart {
            animation: pulse 2s ease-in-out infinite;
            font-family: 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif;
          }

          .intro-card {
            animation: float 3s ease-in-out infinite;
          }
        `}</style>

        {floatingHearts.map(heart => (
          <div
            key={heart.id}
            className="heart-float"
            style={{
              position: 'absolute',
              left: `${heart.left}%`,
              fontSize: `${heart.size}px`,
              animationDuration: `${heart.duration}s`,
              animationDelay: `${heart.delay}s`,
              opacity: heart.opacity,
              pointerEvents: 'none',
              userSelect: 'none',
              willChange: 'transform, opacity'
            }}
          >
            ♥
          </div>
        ))}

        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={`static-${i}`}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${40 + Math.random() * 60}px`,
              color: '#fbcfe8',
              opacity: 0.15,
              transform: `rotate(${Math.random() * 360}deg)`,
              pointerEvents: 'none',
              userSelect: 'none',
              fontFamily: "'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif"
            }}
          >
            ♥
          </div>
        ))}

        <div style={{ maxWidth: '48rem', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <div style={{ marginBottom: '2rem' }}>
            <div className="main-heart" style={{ fontSize: '5rem' }}>♥</div>
          </div>
          
          <h1 className="font-serif" style={{ 
            fontSize: 'clamp(3rem, 10vw, 4.5rem)', 
            fontWeight: 'bold', 
            color: '#881337',
            marginBottom: '1.5rem',
            textShadow: '0 10px 15px rgba(0,0,0,0.1)'
          }}>
            Para Ti
          </h1>
          
          <div className="intro-card" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1.5rem',
            padding: 'clamp(2rem, 5vw, 3rem)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            border: '4px solid #fda4af'
          }}>
            <p className="font-body" style={{ 
              fontSize: 'clamp(1.25rem, 3vw, 1.5rem)',
              color: '#374151',
              marginBottom: '2rem',
              lineHeight: '1.6',
              fontStyle: 'italic'
            }}>
              "Un simple regalito para una persona tan especial te amo"
            </p>
            
            <div className="font-body" style={{ 
              color: '#4b5563',
              fontSize: 'clamp(1rem, 2.5vw, 1.125rem)',
              marginBottom: '2rem'
            }}>
              <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.5rem' }}>✨</span>
                Unas preguntitas
              </p>
              <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.5rem' }}>📅</span>
                Una línea de tiempo de nuestros momentos
              </p>
              <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.5rem' }}>💌</span>
                Una carta especial para ti
              </p>
            </div>

            <button
              onClick={() => setPhase('quiz')}
              className="font-body"
              style={{
                background: 'linear-gradient(to right, #f43f5e, #ec4899)',
                color: 'white',
                padding: '1.25rem 3rem',
                borderRadius: '9999px',
                fontSize: 'clamp(1.125rem, 3vw, 1.25rem)',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 10px 25px rgba(244, 63, 94, 0.3)',
                transition: 'all 0.3s ease',
                transform: 'scale(1)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 20px 40px rgba(244, 63, 94, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 10px 25px rgba(244, 63, 94, 0.3)';
              }}
            >
              Un pequeño recordatorio ♥
            </button>
          </div>

          <div className="font-body" style={{ 
            marginTop: '1.5rem',
            color: '#db2777',
            fontStyle: 'italic',
            fontSize: 'clamp(1rem, 2.5vw, 1.125rem)'
          }}>
            Para Ashley mi niña y mi pollito de colores 💕
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'quiz') {
    const currentQ = questions[currentQuestion];
    const isCorrect = selectedAnswer === currentQ.correct;
    const isWrong = selectedAnswer !== null && selectedAnswer !== currentQ.correct;

    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom right, #e9d5ff, #fce7f3, #ffe4e6)',
        padding: 'clamp(1rem, 3vw, 2rem)'
      }}>
        <div style={{ maxWidth: '48rem', margin: '0 auto' }}>
          <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {questions.map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    width: '3rem',
                    height: '0.5rem',
                    borderRadius: '9999px',
                    background: idx < currentQuestion ? '#22c55e' :
                               idx === currentQuestion ? '#ec4899' : '#d1d5db',
                    transition: 'all 0.5s ease'
                  }}
                />
              ))}
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}>
              <span style={{ fontSize: '1.5rem' }}>🏆</span>
              <span className="font-serif" style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#374151' }}>{score}</span>
            </div>
          </div>

          <div style={{
            background: 'white',
            borderRadius: '1.5rem',
            padding: 'clamp(2rem, 5vw, 3rem)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            border: '4px solid #fbcfe8'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <p className="font-body" style={{ color: '#ec4899', fontSize: '1.125rem', marginBottom: '0.5rem' }}>
                Pregunta {currentQuestion + 1} de {questions.length}
              </p>
              <h2 className="font-serif" style={{ 
                fontSize: 'clamp(1.875rem, 5vw, 2.25rem)',
                fontWeight: 'bold',
                color: '#1f2937',
                marginBottom: '1rem'
              }}>
                {currentQ.question}
              </h2>
              {selectedAnswer !== null && !isCorrect && (
                <p className="font-body" style={{ color: '#9333ea', fontStyle: 'italic', fontSize: '1.125rem' }}>
                  {currentQ.hint}
                </p>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedAnswer === idx;
                const showCorrect = selectedAnswer !== null && idx === currentQ.correct;
                
                return (
                  <button
                    key={idx}
                    onClick={() => selectedAnswer === null && handleAnswer(idx)}
                    disabled={selectedAnswer !== null}
                    className="font-body"
                    style={{
                      width: '100%',
                      padding: '1.5rem',
                      borderRadius: '1rem',
                      textAlign: 'left',
                      fontSize: '1.25rem',
                      transition: 'all 0.5s ease',
                      background: showCorrect ? '#dcfce7' :
                                 isSelected && isWrong ? '#fee2e2' :
                                 selectedAnswer !== null ? '#f3f4f6' :
                                 'linear-gradient(to right, #fce7f3, #f3e8ff)',
                      border: showCorrect ? '4px solid #22c55e' :
                             isSelected && isWrong ? '4px solid #ef4444' :
                             selectedAnswer !== null ? '2px solid #d1d5db' :
                             '2px solid #fbcfe8',
                      cursor: selectedAnswer === null ? 'pointer' : 'default',
                      transform: 'scale(1)'
                    }}
                    onMouseEnter={(e) => {
                      if (selectedAnswer === null) {
                        e.target.style.transform = 'scale(1.02)';
                        e.target.style.border = '2px solid #ec4899';
                        e.target.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedAnswer === null) {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.border = '2px solid #fbcfe8';
                        e.target.style.boxShadow = 'none';
                      }
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div className="font-serif" style={{
                        width: '3rem',
                        height: '3rem',
                        borderRadius: '9999px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        background: showCorrect ? '#22c55e' :
                                   isSelected && isWrong ? '#ef4444' :
                                   '#f472b6',
                        color: 'white'
                      }}>
                        {showCorrect ? '✓' : isSelected && isWrong ? '✗' : String.fromCharCode(65 + idx)}
                      </div>
                      <span style={{ color: '#374151' }}>{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'timeline') {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom right, #312e81, #7e22ce, #db2777)',
        padding: 'clamp(1rem, 3vw, 2rem)',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h1 className="font-serif" style={{
              fontSize: 'clamp(3rem, 8vw, 3.75rem)',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '1rem'
            }}>
              Nuestra Historia
            </h1>
            <p className="font-body" style={{ fontSize: '1.25rem', color: '#fbcfe8', fontStyle: 'italic' }}>
              Cada momento contigo es un tesoro
            </p>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '2px',
              height: '100%',
              background: 'linear-gradient(to bottom, #ec4899, #a855f7)'
            }} />

            {timelineEvents.map((event, idx) => {
              const isVisible = idx <= timelineProgress;
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  style={{
                    position: 'relative',
                    marginBottom: '4rem',
                    transition: 'all 1s ease',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(2.5rem)',
                    transitionDelay: `${idx * 200}ms`
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isLeft ? 'flex-end' : 'flex-start'
                  }}>
                    <div style={{
                      width: '41.666667%',
                      paddingRight: isLeft ? '2rem' : '0',
                      paddingLeft: isLeft ? '0' : '2rem',
                      textAlign: isLeft ? 'right' : 'left'
                    }}>
                      <div style={{
                        background: `linear-gradient(to bottom right, ${event.color.split(' ')[1]}, ${event.color.split(' ')[3]})`,
                        borderRadius: '1rem',
                        padding: '1.5rem',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        border: '4px solid white'
                      }}>
                        <div style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>{event.emoji}</div>
                        <h3 className="font-serif" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
                          {event.title}
                        </h3>
                        <p className="font-body" style={{ fontSize: '0.875rem', color: 'white', opacity: 0.9, marginBottom: '0.75rem' }}>
                          {event.date}
                        </p>
                        <p className="font-body" style={{ color: 'white', lineHeight: '1.6' }}>
                          {event.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '1.5rem',
                    height: '1.5rem',
                    background: 'white',
                    borderRadius: '9999px',
                    border: '4px solid #ec4899',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    zIndex: 10
                  }} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'letter') {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom right, #fffbeb, #ffe4e6, #fce7f3)',
        padding: 'clamp(1rem, 3vw, 2rem)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <style>{`
          @keyframes floatGentle {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(5deg); }
          }
        `}</style>

        {Array.from({ length: 25 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 50}px`,
              color: '#fbcfe8',
              opacity: 0.15,
              pointerEvents: 'none',
              animation: `floatGentle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              fontFamily: "'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif"
            }}
          >
            ♥
          </div>
        ))}

        <div style={{
          maxWidth: '48rem',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10,
          transition: 'all 2s ease',
          opacity: letterVisible ? 1 : 0,
          transform: letterVisible ? 'scale(1)' : 'scale(0.95)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ 
              fontSize: '4.5rem',
              marginBottom: '1rem',
              animation: 'pulse 2s ease-in-out infinite',
              fontFamily: "'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif"
            }}>♥</div>
            <h1 className="font-serif" style={{
              fontSize: 'clamp(3rem, 8vw, 3.75rem)',
              fontWeight: 'bold',
              color: '#881337',
              marginBottom: '0.5rem'
            }}>
              Para el Amor de Mi Vida
            </h1>
          </div>

          <div style={{
            background: 'white',
            borderRadius: '1.5rem',
            padding: 'clamp(2rem, 5vw, 4rem)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            border: '8px solid #fda4af',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: '1rem', left: '1rem', color: '#fda4af', fontSize: '1.875rem' }}>✿</div>
            <div style={{ position: 'absolute', top: '1rem', right: '1rem', color: '#fda4af', fontSize: '1.875rem' }}>✿</div>
            <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', color: '#fda4af', fontSize: '1.875rem' }}>✿</div>
            <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', color: '#fda4af', fontSize: '1.875rem' }}>✿</div>

            <div className="font-body" style={{
              fontSize: 'clamp(1.125rem, 3vw, 1.25rem)',
              color: '#374151',
              lineHeight: '1.6'
            }}>
              {finalLetter.split('\n').map((paragraph, idx) => (
                <p
                  key={idx}
                  style={{
                    marginBottom: '1.5rem',
                    transition: 'all 1s ease',
                    opacity: letterVisible ? 1 : 0,
                    transform: letterVisible ? 'translateY(0)' : 'translateY(20px)',
                    transitionDelay: `${idx * 300}ms`
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#f43f5e',
                fontSize: '1.875rem',
                fontFamily: "'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif"
              }}>
                ♥ 💕 ♥
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <p className="font-body" style={{
              color: '#4b5563',
              fontStyle: 'italic',
              fontSize: 'clamp(1rem, 2.5vw, 1.125rem)'
            }}>
              Feliz Día de San Valentín, mi amor 💕
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}