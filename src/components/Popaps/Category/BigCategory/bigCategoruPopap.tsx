import { useCallback, useEffect, useState } from "react";

import Popap from "../../Popap";
import CategoryPopap from "../Category/category";
import { fetchBigCategory } from "../../../../service/api/category";

import "./style.scss";

const BigCategoryPopap = ({ popap, setPopap }: { popap: boolean, setPopap: Function }) => {
    const [bigCategory, setBigCategory] = useState<[]>([]);
    const [categoryPopap, showCategoryPopap] = useState<boolean>(false);
    const [selectedBig, setSelectBig] = useState();

    const getBigCategory = useCallback(
        async () => {
            try {
                const data = await fetchBigCategory();

                setBigCategory(data);
            } catch (error) {
                console.log(error);
            }
        }, []
    )


    useEffect(
        () => {
            getBigCategory();
        }, []
    )


    const back = () => {
        showCategoryPopap(false);
        setPopap(true);
    }


    const next = (bigCategoryInfo: any) => {
        showCategoryPopap(true);
        setPopap(false);
        setSelectBig(bigCategoryInfo);
    }


    return (
        <>
            <Popap
                popap={popap}
                setPopap={setPopap}
            >
                <div className = "catalog-wrapper">
                    <p className = "catalog-header">Каталог</p>

                    <ul>
                        {
                            bigCategory.length ? (
                                bigCategory.map(
                                    ( i: any ) => <li key={i.id} onClick={() => next(i)}>{i.name}</li>
                                )
                            ) : (
                                <>
                                
                                </>
                            )   
                        }
                    </ul>
                </div>
            </Popap>

            <CategoryPopap 
                setPopap={showCategoryPopap}
                popap={categoryPopap}
                bigCategory={selectedBig}
                back={back}
            />
        </>
    )    
}

export default BigCategoryPopap;