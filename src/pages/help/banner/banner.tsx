import Footer from "../../../components/Footer/footer";

import tg from "../../../assets/img/tg-dark.png";
import email from "../../../assets/svg/mail.svg";

import "./style.scss";

const BannerHelp = () => {
    return (
        <>
            <main className = "banner__help">
                <section className = "banner__help-what">
                    <h4>Что такое баннеры и зачем они?</h4>

                    <p>Рекламные баннеры - мощный элемент продвижения вашего магазина или сайта. Каждый пользователь при входу увидит ваш баннер</p>
                    <p>Баннеры играют важную роль в маркетинге: помогают магазинам привлечь внимание аудитории, увеличить узнаваемость бренда, генерировать трафик и повышать конверсию.</p>
                </section>

                <section className = "banner__help-price">
                    <h4>Сколько стоит публикация баннера?</h4>

                    <p>Публикация баннера на сайте Nova Shop стоит 350 рублей. За эти деньги ваш баннер будет находится в течении 5 дней на сайте и доступен для всех жителей вашего региона</p>
                </section>

                <section className = "banner__help-publish">
                    <h4>Как опубликовать баннер?</h4>

                    <p>Для публикации баннера Вы можете связаться с нами через электронную почту или лично через телеграмм с администратором проекта</p>
                
                    <p>Почта для связи: <b>nova.product.help@gmail.com</b></p>

                    <div className="publicsh__social">
                        <a href="https://t.me/alitesno">
                            <div className = "publicsh__social-tg"><div className = "icon-social" style={{backgroundImage: `url("${tg}")`}} /> Telegramm</div>
                        </a>
                        
                        <a href="mailto:nova.product.help@gmail.com">
                            <div className = "publicsh__social-email"><div className = "icon-social" style={{backgroundImage: `url("${email}")`}} /> E-mail</div>
                        </a>
                    </div>
                </section>
            </main>
            
            <Footer />
        </>
    )
}

export default BannerHelp;