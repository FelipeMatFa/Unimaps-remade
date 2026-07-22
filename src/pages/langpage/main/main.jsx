import { useNavigate } from 'react-router-dom';
import Images from '../../../assets/image';

function Main() {
    const navegate = useNavigate();

    return (
        <main>
            {/* HERO */}
            <section className='lp-hero'>
                <div className='lp-wrap'>
                    <span className='lp-eyebrow'>Plataforma para universitários</span>

                    <h2 className='lp-hero__title'>
                        Seus estudos,{' '}
                        <span className='lp-mark'>
                            organizados
                            <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
                                <path d="M2 14 C 50 20, 150 4, 198 12" fill="none" stroke="#E5A138" strokeWidth="9" strokeLinecap="round" />
                            </svg>
                        </span>{' '}
                        num só lugar.
                    </h2>

                    <p className='lp-hero__subtitle'>
                        Do Enem à faculdade: estude com IA, troque ideias com outros estudantes
                        e guarde seus marcadores de mapa — tudo em um só lugar.
                    </p>

                    <div className='lp-hero__cta'>
                        <button className='btn btn--amber' onClick={() => navegate('/cadastro')}>
                            Criar conta grátis
                        </button>
                        <button className='btn btn--ghost' onClick={() => navegate('/login')}>
                            Já tenho conta
                        </button>
                    </div>

                    <div className='lp-hero__chips'>
                        <span className='lp-chip'>Estudo com IA</span>
                        <span className='lp-chip'>Chat entre estudantes</span>
                        <span className='lp-chip'>Mapa de marcadores</span>
                        <span className='lp-chip'>Provas do Enem</span>
                    </div>
                </div>
            </section>

            {/* RECURSOS */}
            <section className='lp-section'>
                <div className='lp-wrap'>
                    <div className='lp-section__head'>
                        <div>
                            <span className='lp-eyebrow'>O que você encontra aqui</span>
                            <h3 className='lp-section__title'>Conheça nossos recursos</h3>
                        </div>
                        <p className='lp-section__note'>
                            Quatro ferramentas pensadas para o dia a dia de quem estuda para
                            faculdade e vestibular.
                        </p>
                    </div>

                    <div className='lp-features__grid'>
                        <article className='feature-card'>
                            <div className='feature-card__media'>
                                <img src={Images.imagemIA} alt="" />
                            </div>
                            <div className='feature-card__body'>
                                <span className='feature-card__tag'>IA</span>
                                <p className='feature-card__title'>Estudo com IA</p>
                                <p className='feature-card__desc'>
                                    Uma maneira prática e nova de estudar mesmo com pouco tempo.
                                </p>
                            </div>
                        </article>

                        <article className='feature-card'>
                            <div className='feature-card__media'>
                                <img src={Images.Conversas} alt="" />
                            </div>
                            <div className='feature-card__body'>
                                <span className='feature-card__tag'>Comunidade</span>
                                <p className='feature-card__title'>Converse com estudantes</p>
                                <p className='feature-card__desc'>
                                    Troque ideias com outros universitários nos comentários dos posts.
                                </p>
                            </div>
                        </article>

                        <article className='feature-card'>
                            <div className='feature-card__media'>
                                <img src={Images.Marcadores} alt="" />
                            </div>
                            <div className='feature-card__body'>
                                <span className='feature-card__tag'>Mapa</span>
                                <p className='feature-card__title'>Deixe seus marcadores</p>
                                <p className='feature-card__desc'>
                                    Salve seus marcadores do mapa direto na nuvem, sempre à mão.
                                </p>
                            </div>
                        </article>

                        <article className='feature-card'>
                            <div className='feature-card__media'>
                                <img src={Images.Enem} alt="" />
                            </div>
                            <div className='feature-card__body'>
                                <span className='feature-card__tag'>Enem</span>
                                <p className='feature-card__title'>Consulte o Enem</p>
                                <p className='feature-card__desc'>
                                    Acesse as últimas 20 provas do Enem sem precisar baixar nada.
                                </p>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* SPOTLIGHT IA */}
            <section className='lp-section' style={{ paddingTop: 0 }}>
                <div className='lp-wrap'>
                    <div className='lp-spotlight'>
                        <div className='lp-spotlight__media'>
                            <img src={Images.imagemIA} alt="" />
                        </div>
                        <div className='lp-spotlight__body'>
                            <span className='lp-eyebrow'>Estudo com IA</span>
                            <h3 className='lp-spotlight__title'>
                                Um jeito mais inteligente de revisar conteúdo
                            </h3>
                            <p className='lp-spotlight__desc'>
                                Um site criado para ajudar estudantes universitários a organizar
                                e revisar seus estudos com mais eficiência.
                            </p>
                            <div>
                                <button className='btn btn--amber'>Saiba mais</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SOBRE NÓS */}
            <section className='lp-section'>
                <div className='lp-wrap'>
                    <span className='lp-eyebrow'>Quem somos</span>
                    <h3 className='lp-section__title'>Sobre nós</h3>

                    <div className='lp-about__grid' style={{ marginTop: 40 }}>
                        <div className='about-card'>
                            <div className='about-card__icon'><img src={Images.handshake} alt="" /></div>
                            <p className='about-card__title'>Olá, somos o Unimaps</p>
                            <p className='about-card__desc'>
                                Um dos primeiros sites com Inteligência Artificial para auxílio
                                a estudantes universitários.
                            </p>
                        </div>

                        <div className='about-card'>
                            <div className='about-card__icon'><img src={Images.sede} alt="" /></div>
                            <p className='about-card__title'>Fundação</p>
                            <p className='about-card__desc'>
                                Criado na Unisinos — Universidade do Vale do Rio dos Sinos, na
                                Escola de Ensino Médio Senac. Idealizado por Felipe Mattos de Farias.
                            </p>
                        </div>

                        <div className='about-card'>
                            <div className='about-card__icon'><img src={Images.tecnologia} alt="" /></div>
                            <p className='about-card__title'>Tecnologias</p>
                            <p className='about-card__desc'>
                                Desenvolvido com React.js, unindo performance e uma experiência
                                fluida para o estudante.
                            </p>
                        </div>

                        <div className='about-card'>
                            <div className='about-card__icon'><img src={Images.suporte} alt="" /></div>
                            <p className='about-card__title'>Suporte</p>
                            <p className='about-card__desc'>
                                Conte com um canal de suporte dedicado para tirar dúvidas sobre
                                a plataforma.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* APP / PROMO */}
            <section className='lp-section'>
                <div className='lp-wrap'>
                    <div className='lp-promo'>
                        <div>
                            <span className='lp-eyebrow'>Simples, objetivo e seguro</span>
                            <h3 className='lp-promo__title'>O Unimaps sempre com você</h3>
                            <p className='lp-promo__desc'>
                                Acesse seus estudos, marcadores e conversas de onde estiver —
                                na sala de aula, na biblioteca ou em casa.
                            </p>
                            <div className='lp-promo__cta'>
                                <button className='btn btn--solid' onClick={() => navegate('/cadastro')}>
                                    Criar conta
                                </button>
                            </div>
                        </div>

                        <div className='lp-promo__media'>
                            <img src={Images.telaInicial} alt="" />
                        </div>

                        <div className='lp-promo__list'>
                            <p>Acesse sua conta quando e onde quiser.</p>
                            <p>Continue de onde parou em qualquer estudo ou conversa.</p>
                            <p>Seus marcadores e progresso sempre salvos na nuvem.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CRIADOR */}
            <section className='lp-section'>
                <div className='lp-wrap'>
                    <div className='lp-creator'>
                        <div className='lp-creator__photo'>
                            <img src={Images.fotoCriador} alt="Foto do criador do Unimaps" />
                        </div>
                        <div className='lp-creator__body'>
                            <span className='lp-eyebrow'>Quem criou?</span>
                            <h3 className='lp-creator__title'>Felipe Mattos de Farias</h3>
                            <p className='lp-creator__desc'>
                                Programador e estudante da Escola de Ensino Médio do Senac RS
                                da Unisinos, criador do Unimaps.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Main;
