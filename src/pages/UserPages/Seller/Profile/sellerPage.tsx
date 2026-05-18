import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Footer from "../../../../components/Footer/footer";
import ItemsList from "../../../../components/Items/ItemList";
import { fetchSellerInfo, fetchSellerCard } from "../../../../service/api/seller";

import mail from "../../../../assets/svg/mail.svg";
import phone from "../../../../assets/svg/phone.svg";

import "./style.scss";
import "../../profile.scss";


const SellerPage = () => {
    const [sellerInfo, setSellerInfo] = useState<any>();
    const [items, setItems] = useState<[]>([]);

    const isSelf: boolean = sellerInfo?.id == JSON.parse(sessionStorage.getItem("authUser") as string)?.userId;

    const { seller } = useParams<string>();

    
    const fetchSeller = useCallback(
        async () => {
            try {
                const data = await fetchSellerInfo(seller);
                
                setSellerInfo(data);
            } catch(error) {
                console.log(error);
            }
        }, []
    )


    useEffect(
        () => {
            fetchSeller();
        }, []
    )


    const fetchCards = useCallback(
        async () => {
            try {
                const data = await fetchSellerCard(seller);

                setItems(data);
            } catch (error) {
                console.log(error);
            }
        }, [ seller ]
    )


    useEffect(
        () => {
            fetchCards()
        }, []
    )


    return (
        <>
            <main className = "seller__page">
                <section className="info__profile">
                    <div className="info__profile-info">
                        <div className="info__profile-left">
                            <div className="info__profile-img" style={{
                                backgroundImage: "url('https://avatars.mds.yandex.net/get-yapic/65952/aVBlaUx3bI2E3ufcKt8uNIlrx0-1/islands-retina-middle')"
                            }} />
                        </div>
                        
                        <div className="info__profile-right">
                            <h3>{sellerInfo?.name}</h3>

                            <a href={`tel:${sellerInfo?.phone}`}><p>{sellerInfo?.phone} <img src={phone} /></p></a>
                            <a href={`mailto:${sellerInfo?.email}`}><p>{sellerInfo?.email} <img src={mail} /></p></a>
                        </div>
                    </div>

                    <div className="info__profile-buttons">
                        <button>Где находится?</button>
                        <button>Как связаться?</button>
                    </div>
                </section>

                {
                    isSelf && (
                        <section className="info__profile profile_navigation">
                            <ul>
                                <li>Добавить товар</li>
                                <li>Рекламный банер</li>
                                <li>Изменить город</li>
                                <li>Изменить название</li>
                                <li>Изменить контакты</li>
                                <li className="red">Удалить аккаунт</li>
                            </ul>
                        </section>
                    )
                }

                <section>
                    <ItemsList itemList={items} />
                </section>
            </main>

            <Footer />
        </>
    )
}

export default SellerPage;