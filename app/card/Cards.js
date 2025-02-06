import "./Cards.css";

export default function Cards(){
    return (
        <div className="card">
            <img src="img/pfp.png" />
            <div className="card-text">
                <p className="card-title">Vinicius Cunha</p>
                <p className="card-subtitle">Sapin</p>
                <p className="card-description">
                    Web dev em desenvolvimento e entusiasta de uns negocios
                </p>
            </div>
        </div>
    )
}