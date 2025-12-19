import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BedDouble, Ruler, Car, Calendar, CheckCircle2 } from 'lucide-react'; 
import { Button } from './ui/Button';
import { Section } from './ui/Section';
import { useIsMobile, MOBILE_PERF_CONFIG } from '../hooks/useIsMobile';

export const FeaturedProjects: React.FC = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const shouldDisableAnimations = isMobile && MOBILE_PERF_CONFIG.disableAnimations;
  const shouldDisableBlur = isMobile && MOBILE_PERF_CONFIG.disableBlur;

  // Função placeholder para navegação futura
  const handleProjectClick = (project: string) => {
    navigate(`/empreendimento/${project.toLowerCase()}`);
  };

  return (
    <div id="lancamentos" className="relative bg-zinc-50 overflow-hidden">
      
      {/* BACKGROUND SUTIL - Skip blur on mobile */}
      {!shouldDisableBlur && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-yellow-600/5 blur-[150px]" />
          <div className="absolute top-[40%] -right-[10%] w-[60%] h-[60%] rounded-full bg-gray-300/20 blur-[120px]" />
        </div>
      )}

      <Section className="py-24 relative z-10">
        
        {/* HEADER DA SEÇÃO */}
        <div className="text-center mb-24 space-y-6">
          {shouldDisableAnimations ? (
            <div className="inline-block">
              <h2 className="font-serif text-5xl md:text-6xl text-gray-900 tracking-tight">
                Destaques Exclusivos
              </h2>
              <div className="h-[2px] w-24 bg-yellow-600 mx-auto mt-6" />
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <h2 className="font-serif text-5xl md:text-6xl text-gray-900 tracking-tight">
                Destaques Exclusivos
              </h2>
              <div className="h-[2px] w-24 bg-yellow-600 mx-auto mt-6" />
            </motion.div>
          )}
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
            Oportunidades únicas de investimento e moradia com a garantia de excelência.
          </p>
        </div>

        <div className="flex flex-col gap-32">
          
          {/* === PROJETO 1: HIT (O Investimento Tech) === */}
          <div className="grid md:grid-cols-12 gap-8 items-center">
             
             {/* IMAGEM INTERATIVA */}
             <motion.div 
               initial={shouldDisableAnimations ? {} : { opacity: 0, x: -50 }}
               whileInView={shouldDisableAnimations ? {} : { opacity: 1, x: 0 }}
               viewport={{ once: true }}
               whileHover={shouldDisableAnimations ? {} : { scale: 1.02 }}
               transition={{ duration: 0.4 }}
               onClick={() => handleProjectClick('HIT')}
               className="md:col-span-7 relative group cursor-pointer"
             >
                {/* Glow Dourado - skip on mobile */}
                {!shouldDisableBlur && (
                  <div className="absolute -inset-1 bg-yellow-600/0 group-hover:bg-yellow-600/20 blur-xl transition-all duration-500 -z-10" />
                )}

                <div className={`relative h-[500px] md:h-[600px] w-full overflow-hidden ${shouldDisableBlur ? 'shadow-lg' : 'shadow-2xl'} bg-white`}>
                   <div className="absolute inset-4 border border-white/30 z-20 pointer-events-none" />
                   
                   <img 
                       src="/images/HIT/HITzigzag_main.webp" 
                       alt="HIT Smart Living" 
                       className={`w-full h-full object-cover ${shouldDisableAnimations ? '' : 'transition-transform duration-1000 group-hover:scale-105'}`}
                       loading="lazy"
                   />
                   
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-700" />
                   
                   <div className="absolute bottom-8 right-8 opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-all duration-500">
                      <span className={`${shouldDisableBlur ? 'bg-white' : 'bg-white/90 backdrop-blur'} text-gray-900 px-6 py-3 text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg`}>
                        Ver Detalhes <ArrowRight size={14} />
                      </span>
                   </div>
                </div>
             </motion.div>

             {/* TEXTO - HIT */}
             <motion.div 
               initial={shouldDisableAnimations ? {} : { opacity: 0, x: 50 }}
               whileInView={shouldDisableAnimations ? {} : { opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="md:col-span-5 md:pl-8 space-y-8"
             >
                <div>
                    <span className="text-yellow-600 font-bold tracking-widest text-xs uppercase mb-2 block">Lançamento</span>
                    <h3 className="text-5xl font-serif text-gray-900 mb-4">HIT</h3>
                    <p className="text-xl text-gray-500 italic font-light border-l-2 border-yellow-600 pl-4">
                        "É Moderno. É Prático. É Rentável."
                    </p>
                </div>

                <p className="text-gray-600 leading-relaxed text-base font-light">
                    Localizado na <strong>Cidade Universitária</strong>, o HIT une a tendência mundial dos compactos com tecnologia de ponta. O metro quadrado mais desejado de Anápolis, pensado para o investidor que busca valorização e liquidez.
                </p>

                <ul className="space-y-4 pt-4 border-t border-gray-200">
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        <BedDouble className="text-yellow-600 w-5 h-5" /> 
                        <span>1 e 2 Quartos</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        <Ruler className="text-yellow-600 w-5 h-5" /> 
                        <span>38m² a 69m²</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        <Car className="text-yellow-600 w-5 h-5" /> 
                        <span>1 Vaga de Garagem</span>
                    </li>
                </ul>

                <Button 
                  onClick={() => handleProjectClick('HIT')}
                  className="w-full md:w-auto bg-gray-900 text-white hover:bg-yellow-600 px-10 py-4 uppercase tracking-widest text-xs font-bold transition-all duration-300"
                >
                    Ver Oportunidade
                </Button>
             </motion.div>
          </div>

          {/* === PROJETO 2: ARES (Novo Marco) === */}
          <div className="grid md:grid-cols-12 gap-8 items-center">
             
             {/* TEXTO - ARES (Esquerda) */}
             <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="md:col-span-5 md:pr-8 space-y-8 order-2 md:order-1"
             >
                <div className="md:text-right">
                    <span className="text-gray-900 bg-gray-200 px-3 py-1 font-bold tracking-widest text-xs uppercase mb-2 inline-block">Destaque</span>
                    <h3 className="text-5xl font-serif text-gray-900 mb-4">ARES</h3>
                    <p className="text-xl text-gray-500 italic font-light border-r-2 border-yellow-600 pr-4 inline-block">
                        "Viver novos ares no bairro mais nobre"
                    </p>
                </div>

                <p className="text-gray-600 leading-relaxed text-base font-light md:text-right">
                    O novo marco na paisagem urbana do <strong>Jundiaí</strong>. Com 30 andares e vista panorâmica, o Ares redefine o conceito de alto padrão com lazer no Rooftop e Sub Living.
                </p>

                <ul className="space-y-4 pt-4 border-t border-gray-200 md:flex md:flex-col md:items-end">
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        2 e 3 Quartos <BedDouble className="text-yellow-600 w-5 h-5" />
                    </li>
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        62m² a 82m² <Ruler className="text-yellow-600 w-5 h-5" />
                    </li>
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        Rooftop + Sub Living <Calendar className="text-yellow-600 w-5 h-5" />
                    </li>
                </ul>

                <div className="md:flex md:justify-end">
                    <Button 
                      onClick={() => handleProjectClick('ARES')}
                      className="w-full md:w-auto bg-gray-900 text-white hover:bg-yellow-600 px-10 py-4 uppercase tracking-widest text-xs font-bold transition-all duration-300"
                    >
                        Ver Oportunidade
                    </Button>
                </div>
             </motion.div>

             {/* IMAGEM INTERATIVA (Direita) */}
             <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               whileHover={{ scale: 1.02 }}
               transition={{ duration: 0.4 }}
               onClick={() => handleProjectClick('ARES')}
               className="md:col-span-7 relative group cursor-pointer order-1 md:order-2"
             >
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-yellow-600/0 group-hover:bg-yellow-600/20 blur-xl transition-all duration-500 -z-10" />

                <div className="relative h-[500px] md:h-[600px] w-full overflow-hidden shadow-2xl bg-white">
                   <div className="absolute inset-4 border border-white/30 z-20 pointer-events-none" />
                   
                   <img 
                       src="/images/Ares/ares-1.webp" 
                       alt="Ares Jundiaí" 
                       className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                   />
                   
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-700" />

                   <div className="absolute bottom-8 left-8 opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-all duration-500">
                      <span className="bg-white/90 backdrop-blur text-gray-900 px-6 py-3 text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg">
                        Ver Detalhes <ArrowRight size={14} />
                      </span>
                   </div>
                </div>
             </motion.div>
          </div>

          {/* === PROJETO 3: UNION AMÉRICAS === */}
          <div className="grid md:grid-cols-12 gap-8 items-center">
             
             {/* IMAGEM INTERATIVA */}
             <motion.div 
               initial={shouldDisableAnimations ? {} : { opacity: 0, x: -50 }}
               whileInView={shouldDisableAnimations ? {} : { opacity: 1, x: 0 }}
               viewport={{ once: true }}
               whileHover={shouldDisableAnimations ? {} : { scale: 1.02 }}
               transition={{ duration: 0.4 }}
               onClick={() => handleProjectClick('UNION')}
               className="md:col-span-7 relative group cursor-pointer"
             >
                {/* Glow Dourado - skip on mobile */}
                {!shouldDisableBlur && (
                  <div className="absolute -inset-1 bg-yellow-600/0 group-hover:bg-yellow-600/20 blur-xl transition-all duration-500 -z-10" />
                )}

                <div className={`relative h-[500px] md:h-[600px] w-full overflow-hidden ${shouldDisableBlur ? 'shadow-lg' : 'shadow-2xl'} bg-white`}>
                   <div className="absolute inset-4 border border-white/30 z-20 pointer-events-none" />
                   
                   <img 
                       src="/images/UNION AMERICAS/Union-Americas-32.webp" 
                       alt="UNION AMÉRICAS" 
                       // AJUSTE AQUI: Mude objectPosition para alinhar (ex: 'center top') e scale para zoom (ex: scale-[1.2])
                       className={`w-full h-full object-cover object-center scale-[1.0] ${shouldDisableAnimations ? '' : 'transition-transform duration-1000 group-hover:scale-105'}`}
                       loading="lazy"
                   />
                   
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-700" />
                   
                   <div className="absolute bottom-8 right-8 opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-all duration-500">
                      <span className={`${shouldDisableBlur ? 'bg-white' : 'bg-white/90 backdrop-blur'} text-gray-900 px-6 py-3 text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg`}>
                        Ver Detalhes <ArrowRight size={14} />
                      </span>
                   </div>
                </div>
             </motion.div>

             {/* TEXTO - UNION */}
             <motion.div 
               initial={shouldDisableAnimations ? {} : { opacity: 0, x: 50 }}
               whileInView={shouldDisableAnimations ? {} : { opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="md:col-span-5 md:pl-8 space-y-8"
             >
                <div>
                    <span className="text-yellow-600 font-bold tracking-widest text-xs uppercase mb-2 block">Lançamento</span>
                    <h3 className="text-5xl font-serif text-gray-900 mb-4">UNION</h3>
                    <p className="text-xl text-gray-500 italic font-light border-l-2 border-yellow-600 pl-4">
                        "Rentabilidade e estilo de vida."
                    </p>
                </div>

                <p className="text-gray-600 leading-relaxed text-base font-light">
                    O equilíbrio perfeito no <strong>Jardim das Américas</strong>. Studios compactos de alto padrão, pensados para quem busca investir com segurança ou morar com praticidade ao lado da universidade.
                </p>

                <ul className="space-y-4 pt-4 border-t border-gray-200">
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        <BedDouble className="text-yellow-600 w-5 h-5" /> 
                        <span>Studios Compactos</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        <Ruler className="text-yellow-600 w-5 h-5" /> 
                        <span>19m² a 34m²</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        <Car className="text-yellow-600 w-5 h-5" /> 
                        <span>Vaga Rotativa</span>
                    </li>
                </ul>

                <Button 
                  onClick={() => handleProjectClick('UNION')}
                  className="w-full md:w-auto bg-gray-900 text-white hover:bg-yellow-600 px-10 py-4 uppercase tracking-widest text-xs font-bold transition-all duration-300"
                >
                    Ver Oportunidade
                </Button>
             </motion.div>
          </div>

          {/* === PROJETO 4: DOMUS BLACK (A Grife) === */}
          <div className="grid md:grid-cols-12 gap-8 items-center">
             
             {/* TEXTO - DOMUS (Esquerda) */}
             <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="md:col-span-5 md:pr-8 space-y-8 order-2 md:order-1"
             >
                <div className="md:text-right">
                    <span className="text-gray-900 bg-gray-200 px-3 py-1 font-bold tracking-widest text-xs uppercase mb-2 inline-block">Black Edition</span>
                    <h3 className="text-5xl font-serif text-gray-900 mb-4">DOMUS</h3>
                    <p className="text-xl text-gray-500 italic font-light border-r-2 border-yellow-600 pr-4 inline-block">
                        "Um novo conceito de sofisticação urbana."
                    </p>
                </div>

                <p className="text-gray-600 leading-relaxed text-base font-light md:text-right">
                    Uma obra-prima assinada pelo <strong>Estúdio LF</strong>. Idealizado para o novo viver, o Domus une beleza, conforto e hiperconexão na região de maior demanda da cidade.
                </p>

                <ul className="space-y-4 pt-4 border-t border-gray-200 md:flex md:flex-col md:items-end">
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        1 Quarto <BedDouble className="text-yellow-600 w-5 h-5" /> 
                    </li>
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        23m² a 38m² <Ruler className="text-yellow-600 w-5 h-5" /> 
                    </li>
                    <li className="flex items-center gap-3 text-gray-800 font-medium">
                        Em Construção <Calendar className="text-yellow-600 w-5 h-5" /> 
                    </li>
                </ul>

                <div className="md:flex md:justify-end">
                    <Button 
                      onClick={() => handleProjectClick('DOMUS')}
                      className="w-full md:w-auto bg-gray-900 text-white hover:bg-yellow-600 px-10 py-4 uppercase tracking-widest text-xs font-bold transition-all duration-300"
                    >
                        Ver Oportunidade
                    </Button>
                </div>
             </motion.div>

             {/* IMAGEM INTERATIVA (Direita) */}
             <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               whileHover={{ scale: 1.02 }}
               transition={{ duration: 0.4 }}
               onClick={() => handleProjectClick('DOMUS')}
               className="md:col-span-7 relative group cursor-pointer order-1 md:order-2"
             >
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-yellow-600/0 group-hover:bg-yellow-600/20 blur-xl transition-all duration-500 -z-10" />

                <div className="relative h-[500px] md:h-[600px] w-full overflow-hidden shadow-2xl bg-white">
                   <div className="absolute inset-4 border border-white/30 z-20 pointer-events-none" />
                   
                   <img 
                       src="/images/DOMUS/domuszigzag_main.webp" 
                       alt="DOMUS Empreendimento" 
                       className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                   />
                   
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-700" />

                   <div className="absolute bottom-8 left-8 opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-all duration-500">
                      <span className="bg-white/90 backdrop-blur text-gray-900 px-6 py-3 text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg">
                        Ver Detalhes <ArrowRight size={14} />
                      </span>
                   </div>
                </div>
             </motion.div>
          </div>

        </div>
      </Section>
    </div>
  );
};