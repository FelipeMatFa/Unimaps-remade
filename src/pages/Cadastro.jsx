import { useNavigate } from 'react-router-dom';
import '../styles/Login.css'
import FormCadastro from "../components/FormCadastro";
import icoLogo from '../assets/ico-logo.png'

function Cadastro(){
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
                    <h1 id='texto-boas-vindas'>Bem-vindo(a)!</h1>
                    <p id='texto-mensagem'>Crie sua conta e comece a organizar seus estudos.</p>
                    <div className='chips'>
                        <span>Estudo com IA</span>
                        <span>Mapa de marcadores</span>
                        <span>Provas do Enem</span>
                    </div>
                </section>
                <FormCadastro></FormCadastro>
            </div>
        </div>
    )
}

export default Cadastro;
