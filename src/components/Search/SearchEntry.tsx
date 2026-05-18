import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./style.scss";

const SearchEntry = ({ value, setValue, onSearch }: { value: string, setValue: Function, onSearch?: Function }) => {
    const [placeholder, setPlaceholder] = useState<string>("Я ищу...");
    const navigate = useNavigate();

    const placeholders: string[] = [
        "Красные ботинки", "Игровой ноутбук", "Смартфон", "Летнее платье", "Канцелярия в школу", "Игрушки", "Шины", "Компьютерный стол", "Электрогитара", "Найти всё что угодно!", "Клавиатура", "Машинное масло"
    ]

    useEffect(
        () => {
            const pashalochka = Math.floor(Math.random() * 20);

            if (value == "empty") {
                setValue("");
            }

            if (pashalochka == 1) {
                setPlaceholder("Найти всё. Вы кстати отлично выглядите)");
            } else {
                setPlaceholder(placeholders[Math.floor(Math.random()*placeholders.length)]);
            }
        }, []
    )

    return (
        <div className="search__entry">
            <span className="search__entry-icon" />
            <input type="text" className="search__input" placeholder={placeholder} defaultValue={value} onChange={(e) => setValue(e.target.value)} />
            <button className="search__entry-btn" onClick={() => onSearch ? onSearch() : navigate(`/search/${value ? value : ""}`)}>Поиск</button>
        </div>
    )
}

export default SearchEntry;