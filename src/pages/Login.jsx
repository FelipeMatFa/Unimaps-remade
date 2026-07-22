import { useNavigate } from 'react-router-dom';
import '../styles/Login.css'
import Formulario from '../components/FormLogin'
import icoLogo from '../assets/ico-logo.png'

function Login(){
    const navegate = useNavigate();

    return(
        <div className='auth-page'>
            <button className='auth-brand' onClick={() => navegate('/')}>
                <img src={icoLogo} alt="Logo Unimaps" />
                <span>Unimaps</span>
            </button>

            <div className='div-login'>
                <section className='div-login_boas-vindas'>
                    <span className='eyebrow'>Plataforma para universitários</span>
                    <h1 id='texto-boas-vindas'>Bem-vindo(a) de volta!</h1>
                    <p id='texto-mensagem'>Você pode se logar com a sua conta cadastrada.</p>
                    <div className='chips'>
                        <span>Estudo com IA</span>
                        <span>Mapa de marcadores</span>
                        <span>Provas do Enem</span>
                    </div>
                </section>
                <Formulario/>
            </div>
        </div>
    )
}
export default Login;
