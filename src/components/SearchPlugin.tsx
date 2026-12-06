import '../components/Nav/Nav.css';

type Props = { onFilter: (text: string) => void }

export const SearchPlugin = ({ onFilter }: Props) => (
  <input className="search-input" placeholder="Пошук" onChange={e => onFilter(e.target.value.trim())} />
);