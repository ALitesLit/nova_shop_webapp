import Popap from "../Popap";

import "./style.scss";

const SortPopap = ({ sort, setSort, popap, setPopap }: { sort: number, setSort: Function, popap: boolean, setPopap: Function }) => {
    const handleSort = (sort: number) => {
        setSort(sort);
        setPopap(false);
    }

    return (
        <Popap
            setPopap={setPopap}
            popap={popap}
        >
            <div className="sort__popap-content">
                <ul>
                    <li className={`${sort == 0 && "active"}`} onClick={() => handleSort(0)}>Сначала дешевле</li>
                    <li className={`${sort == 1 && "active"}`} onClick={() => handleSort(1)}>Сначала дороже</li>
                    <li className={`${sort == 2 && "active"}`} onClick={() => handleSort(2)}>Сначала новые</li>
                    <li className={`element-no-active`}>Сначала полулярные</li>
                    <li className={`element-no-active`}>С большими скидками</li>
                    {/* <li className={`${sort == "популярные" && "active"}`} onClick={() => handleSort("популярные")}>Сначала полулярные</li> */}
                    {/* <li className={`${sort == "большие скидки" && "active"}`} onClick={() => handleSort("большие скидки")}>С большими скидками</li> */}
                </ul>
            </div>
        </Popap>
    )
}

export default SortPopap;