import { Link } from 'react-router'

export default function NotFound() {
    return (
        <>
            <section>
                <h1>
                    404
                </h1>
                <p>Oups, cette page n'existe pas.</p>
                <Link to="/">Retour à l'acceuil</Link>
            </section>
        </>
    )
}