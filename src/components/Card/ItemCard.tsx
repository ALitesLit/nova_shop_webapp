import { useCallback, useEffect, useState } from "react";

import { fetchSellerInfo } from "../../service/api/seller";
import FavoriteButton from "../FavoriteButton/FavoriteButton";

import "./style.scss";

const ItemCard = ({ card }: { card: any }) => {
    const [sellerInfo, setSellerInfo] = useState<any>();


    const getSellerInfo = useCallback(
        async () => {
            try {
                const data = await fetchSellerInfo(card?.author);

                setSellerInfo(data);
            } catch (error) {
                console.log(error);
            }
        }, []
    )


    useEffect(
        () => {
            getSellerInfo();
        }, [card]
    )


    return (
        <div className = "item__card" style={{
            border: `${card?.vip ? "3px solid rgb(0, 226, 0)" : "2px solid black"}`
        }}>
            <div className = "item__card-top">
                <div className = "top">
                    {
                        card?.lastPrice && (
                            <div className = "top-discont">
                                Скидка
                            </div>
                        )
                    }

                    {
                        card?.insideSite && (
                            <div className = "top-inside">
                                Сторонний
                            </div>
                        )
                    }

                    {
                        card?.vip && (
                            <div className = "top-vip">
                                VIP
                            </div>
                        )
                    }
                </div>

                <div className="top-right">
                    <FavoriteButton idCard={card?.id} />
                </div>
            </div>

            <div className = "item__card-content" onClick={
                () => window.location.href = `/${card?.id}`
            }>
                <div className = "item__card-img" style={{
                    backgroundImage: "url('https://avatars.mds.yandex.net/get-mpic/5194541/img_id1161120101040584003.jpeg/orig')"
                }} />

                <div className="item__card-info">
                    <h4 className="item__card-name">{card?.name}</h4>
                    
                    <div className="item__card-prices">
                        <p className={`item__card-price ${card?.vip && "red"}`}>{card?.price == 0 ? 'Бесплатно' : `${new Intl.NumberFormat("RU").format(card?.price)} ₽`}</p>
                        
                        {card?.lastPrice && <p className="item__card-last-price">{new Intl.NumberFormat("RU").format(card?.lastPrice)}</p>}
                    </div>
                </div>

                <div className="bottom__info">
                    <p className="bottom__info-city">Макеевка</p>
                    <p className="bottom__info-name">{sellerInfo?.name}</p>
                </div>
            </div>
        </div>
    )
}

export default ItemCard;