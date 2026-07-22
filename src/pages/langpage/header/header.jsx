import { useNavigate } from 'react-router-dom';
import icoLogo from '../../../assets/ico-logo.png';

function Header() {
    const navegate = useNavigate();

    const handleLoginClick = () => {
        navegate('/login');
    };
    const handleCadastroClick = () => {
        navegate('/cadastro');
    };

    return (
        <header className='lp-header'>
            <div className='lp-wrap'>
                <div className='lp-header__brand'>
                    <img src={icoLogo} alt="Logo Unimaps" />
                    <h1>Unimaps</h1>
                </div>

                <div className='lp-header__actions'>
                    <button
                        className='btn btn--ghost'
                        onClick={handleLoginClick}
                    >Fazer login</button>

                    <button
                        className='btn btn--solid'
                        onClick={handleCadastroClick}
                    >Cadastrar-se</button>
                </div>
            </div>
        </header>
    );
}

export default Header;
