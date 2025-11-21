import useDocumentTitle from "../../hooks/useDocumentTitle";

function NotFoundPage() {
    useDocumentTitle("404 - Not Found");// Tp jour 3 - Exo 3
    return (
        <>
            {/* Tp jour 3 - Exo 2  */}
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h1 className="title">404 - Page non trouvée</h1>
                <p>La page que vous recherchez n'existe pas ou a été déplacée.</p>
                <a href="/" style={{ textDecoration: 'none', color: 'white', backgroundColor: '#007BFF', padding: '10px 20px', borderRadius: '5px' }}>
                    Retour à l'accueil
                </a>
            </div>
        </>
    )
}
export default NotFoundPage;