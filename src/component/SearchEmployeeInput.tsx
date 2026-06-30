import {Input} from 'antd';


type inputProps = {
    text: string
    setText: (text: string) => void
};

const SearchEmployeeInput = ({text, setText}: inputProps) => {

    const debouncer = (func: Function, delay: number) => {
        let timer: NodeJS.Timeout;
        return function (...args: any[]) {
            clearTimeout(timer);
            timer = setTimeout(() => func(...args), delay);
        };
    }

    const handleChange = debouncer((e: React.ChangeEvent<HTMLInputElement>) => {
        const searchTerm = e.target.value;
        setText(searchTerm);
    }, 500);


  return <Input placeholder="Search employees..." onChange={handleChange} value={text} />;
};

export default SearchEmployeeInput;
