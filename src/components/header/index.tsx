import logoImg from '../../assets/logo.svg';
import { Button } from '../button';
import { HeaderContainer } from './styles';

export function Header() {
	return (
		<HeaderContainer>
			<div>
				<nav>
					<img src={logoImg} alt="Logo" />
					<Button variant="secondary">LABEL</Button>
				</nav>
			</div>
		</HeaderContainer>
	);
}
